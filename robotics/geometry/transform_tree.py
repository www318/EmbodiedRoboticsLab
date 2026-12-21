"""Transform tree (TF-like) for coordinate frame lookups.

Convention: ``transform = tree.lookup(target, source)`` returns T_{target, source}, i.e. the
transform that maps points expressed in ``source`` into ``target``:
``point_target = transform.apply(point_source)``.
"""

from __future__ import annotations

from dataclasses import dataclass

import numpy as np

from robotics.core.errors import TransformLookupError
from robotics.core.types import Transform

IDENTITY_Q = np.array([1.0, 0.0, 0.0, 0.0])


@dataclass
class _Edge:
    parent: str
    child: str
    position: np.ndarray
    quaternion: np.ndarray
    timestamp: float


class TransformTree:
    def __init__(self, root: str = "world") -> None:
        self.root = root
        self._frames: dict[str, _Edge] = {}
        self._children: dict[str, list[str]] = {root: []}

    # ------------------------------------------------------------------ registration
    def add_frame(
        self,
        parent: str,
        child: str,
        position=(0.0, 0.0, 0.0),
        quaternion=(1.0, 0.0, 0.0, 0.0),
        *,
        timestamp: float = 0.0,
        overwrite: bool = False,
    ) -> None:
        if child == self.root:
            raise TransformLookupError(f"cannot re-parent root frame '{self.root}'")
        if child in self._frames and not overwrite:
            raise TransformLookupError(f"frame '{child}' already exists")
        if child == parent:
            raise TransformLookupError("parent and child frames must differ")
        if child in self._frames and overwrite:
            old = self._frames[child]
            self._children[old.parent] = [c for c in self._children.get(old.parent, []) if c != child]
        q = np.asarray(quaternion, dtype=np.float64).reshape(4)
        q = q / np.linalg.norm(q)
        self._frames[child] = _Edge(
            parent=parent,
            child=child,
            position=np.asarray(position, dtype=np.float64).reshape(3),
            quaternion=q,
            timestamp=float(timestamp),
        )
        self._children.setdefault(parent, []).append(child)
        self._children.setdefault(child, [])
        self._check_acyclic()

    def update_frame(
        self,
        parent: str,
        child: str,
        position,
        quaternion,
        *,
        timestamp: float = 0.0,
    ) -> None:
        """Move/attach a frame (e.g. a camera mounted after start-up)."""
        if child in self._frames:
            old = self._frames[child]
            if old.parent != parent:
                self.remove_frame(child)
                self.add_frame(parent, child, position, quaternion, timestamp=timestamp)
                return
            self._frames[child] = _Edge(
                parent,
                child,
                np.asarray(position, dtype=np.float64).reshape(3),
                self._normalize(quaternion),
                float(timestamp),
            )
        else:
            self.add_frame(parent, child, position, quaternion, timestamp=timestamp)

    @staticmethod
    def _normalize(quaternion) -> np.ndarray:
        q = np.asarray(quaternion, dtype=np.float64).reshape(4)
        n = np.linalg.norm(q)
        if n < 1e-12:
            raise TransformLookupError("zero-norm quaternion")
        return q / n

    def remove_frame(self, child: str) -> None:
        if child not in self._frames:
            raise TransformLookupError(f"unknown frame '{child}'")
        descendants = self._descendants(child)
        for name in descendants:
            edge = self._frames.pop(name)
            self._children[edge.parent] = [c for c in self._children.get(edge.parent, []) if c != name]
            self._children.pop(name, None)

    def _descendants(self, frame: str) -> list[str]:
        out = [frame]
        stack = list(self._children.get(frame, []))
        while stack:
            c = stack.pop()
            out.append(c)
            stack.extend(self._children.get(c, []))
        return out

    def _check_acyclic(self) -> None:
        for frame in self._frames:
            seen = set()
            cur = frame
            while cur in self._frames:
                if cur in seen:
                    raise TransformLookupError("cycle detected in transform tree")
                seen.add(cur)
                cur = self._frames[cur].parent

    # ------------------------------------------------------------------ queries
    def has_frame(self, frame: str) -> bool:
        return frame == self.root or frame in self._frames

    def frames(self) -> list[str]:
        return [self.root, *self._frames.keys()]

    def parent(self, frame: str) -> str:
        if frame == self.root:
            raise TransformLookupError("root frame has no parent")
        if frame not in self._frames:
            raise TransformLookupError(f"unknown frame '{frame}'")
        return self._frames[frame].parent

    def _edge_to_parent(self, frame: str, timestamp: float | None = None) -> Transform:
        """Return T_{parent, frame}."""
        edge = self._frames[frame]
        return Transform(
            parent_frame=edge.parent,
            child_frame=edge.child,
            position=edge.position.copy(),
            quaternion=edge.quaternion.copy(),
            timestamp=edge.timestamp if timestamp is None else timestamp,
        )

    def lookup(self, target: str, source: str, timestamp: float | None = None) -> Transform:
        """Return T_{target, source}."""
        if not self.has_frame(target):
            raise TransformLookupError(f"unknown target frame '{target}'")
        if not self.has_frame(source):
            raise TransformLookupError(f"unknown source frame '{source}'")
        result = Transform(target, target, np.zeros(3), IDENTITY_Q.copy(), 0.0 if timestamp is None else timestamp)
        if target == source:
            return result

        # Ancestors of target -> T_{target, ancestor}
        target_chain = self._chain_to_root(target)
        source_chain = self._chain_to_root(source)
        target_anc = [f for f, _ in target_chain] + [self.root]
        source_anc = [f for f, _ in source_chain] + [self.root]
        common = next((f for f in target_anc if f in source_anc), None)
        if common is None:
            raise TransformLookupError(
                f"frames '{target}' and '{source}' are not connected in the transform tree"
            )

        # T_{target, common} = product of inverse of edges along target -> common
        T_target_common = _identity(target)
        for child, _parent in target_chain:
            if child == common:
                break
            edge = self._edge_to_parent(child, timestamp)
            T_target_common = _compose(T_target_common, _inverse(edge))

        # T_{common, source} = product of edges along source -> common (reversed)
        edges_src: list[Transform] = []
        for child, _parent in source_chain:
            if child == common:
                break
            edges_src.append(self._edge_to_parent(child, timestamp))
        T_common_source = _identity(common)
        for edge in reversed(edges_src):
            T_common_source = _compose(T_common_source, edge)

        T = _compose(T_target_common, T_common_source)
        T.parent_frame = target
        T.child_frame = source
        if timestamp is not None:
            T.timestamp = timestamp
        else:
            times = [t for t in (self._edge_to_parent(c).timestamp for c, p in target_chain if c != common)]
            times += [e.timestamp for e in edges_src]
            T.timestamp = float(max(times)) if times else 0.0
        return T

    def _chain_to_root(self, frame: str) -> list[tuple[str, str]]:
        chain: list[tuple[str, str]] = []
        cur = frame
        seen = set()
        while cur != self.root:
            if cur in seen:
                raise TransformLookupError("cycle detected in transform tree")
            seen.add(cur)
            edge = self._frames.get(cur)
            if edge is None:
                raise TransformLookupError(f"frame '{frame}' is not connected to root '{self.root}'")
            chain.append((cur, edge.parent))
            cur = edge.parent
        return chain

    def apply(self, target: str, source: str, point, timestamp: float | None = None) -> np.ndarray:
        return self.lookup(target, source, timestamp).apply(point)


def _identity(frame: str) -> Transform:
    return Transform(frame, frame, np.zeros(3), IDENTITY_Q.copy())


def _compose(a: Transform, b: Transform) -> Transform:
    """T1 * T2."""
    R1 = _mat(a)
    R2 = _mat(b)
    R = R1 @ R2
    t = R1 @ b.position + a.position
    q = _quat_from_matrix(R)
    return Transform(a.parent_frame, b.child_frame, t, q, max(a.timestamp, b.timestamp))


def _inverse(t: Transform) -> Transform:
    R = _mat(t)
    Rt = R.T
    return Transform(t.child_frame, t.parent_frame, -Rt @ t.position, _quat_from_matrix(Rt), t.timestamp)


def _mat(t: Transform) -> np.ndarray:
    from robotics.geometry.quaternion import quat_to_matrix

    return quat_to_matrix(t.quaternion)


def _quat_from_matrix(R: np.ndarray) -> np.ndarray:
    from robotics.geometry.quaternion import quat_from_matrix

    return quat_from_matrix(R)

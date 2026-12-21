import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { api } from "../api";
import type { AppState, SceneInfo } from "../types";

// ---------------------------------------------------------------------------
// Coordinate helpers: robot frame (x forward, y left, z up) -> three.js (Y up)
// Mapping M = RotX(-90deg): (x, y, z) -> (x, z, -y). Rotations transform by
// conjugation R_three = M R_robot M^T  =>  q_three = qM * q * conj(qM).
// ---------------------------------------------------------------------------
type Wxyz = [number, number, number, number];
const SQ = Math.SQRT1_2;
const Q_MAP: Wxyz = [SQ, -SQ, 0, 0];

function qMul(a: Wxyz, b: Wxyz): Wxyz {
  const [w1, x1, y1, z1] = a;
  const [w2, x2, y2, z2] = b;
  return [
    w1 * w2 - x1 * x2 - y1 * y2 - z1 * z2,
    w1 * x2 + x1 * w2 + y1 * z2 - z1 * y2,
    w1 * y2 - x1 * z2 + y1 * w2 + z1 * x2,
    w1 * z2 + x1 * y2 - y1 * x2 + z1 * w2,
  ];
}

function qConj(q: Wxyz): Wxyz {
  return [q[0], -q[1], -q[2], -q[3]];
}

function qNorm(q: Wxyz): Wxyz {
  const n = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
  return [q[0] / n, q[1] / n, q[2] / n, q[3] / n];
}

function toThreeQuat(q: number[]): THREE.Quaternion {
  const qq = qNorm([q[0], q[1], q[2], q[3]]);
  const r = qMul(qMul(Q_MAP, qq), qConj(Q_MAP));
  return new THREE.Quaternion(r[1], r[2], r[3], r[0]);
}

function toThreePos(p: number[] | THREE.Vector3): THREE.Vector3 {
  const v = p instanceof THREE.Vector3 ? p : new THREE.Vector3(p[0], p[1], p[2]);
  return new THREE.Vector3(v.x, v.z, -v.y);
}

function toThreeVec(p: number[]): THREE.Vector3 {
  return new THREE.Vector3(p[0], p[2], -p[1]);
}

// ---------------------------------------------------------------------------
// Robot visual mesh cache (module-level so switching tabs does not refetch)
// ---------------------------------------------------------------------------
const geometryCache = new Map<string, Promise<THREE.BufferGeometry[]>>();
const materialCache = new Map<string, THREE.MeshStandardMaterial>();
const objLoader = new OBJLoader();
// OBJ vertices are expressed in the robot/body frame (x, y, z). Convert them once into
// three.js axes with M = RotX(-90deg): (x, y, z) -> (x, z, -y) so that body/geom transforms
// (which are also converted by conjugation with M) place every part correctly.
const ROBOT_TO_THREE = new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1);

function loadObjGeometries(url: string): Promise<THREE.BufferGeometry[]> {
  const cached = geometryCache.get(url);
  if (cached) return cached;
  const promise = new Promise<THREE.BufferGeometry[]>((resolve, reject) => {
    objLoader.load(
      url,
      (group) => {
        const geoms: THREE.BufferGeometry[] = [];
        group.traverse((child) => {
          const mesh = child as THREE.Mesh;
          if ((mesh as unknown as { isMesh?: boolean }).isMesh && mesh.geometry) {
            const g = mesh.geometry;
            if (!g.getAttribute("normal")) g.computeVertexNormals();
            g.applyMatrix4(ROBOT_TO_THREE);
            g.computeBoundingSphere();
            geoms.push(g);
          }
        });
        if (geoms.length === 0) reject(new Error(`no mesh geometry in ${url}`));
        else resolve(geoms);
      },
      undefined,
      (err) => reject(err instanceof Error ? err : new Error(String(err))),
    );
  });
  geometryCache.set(url, promise);
  return promise;
}

function materialFor(color: number[]): THREE.MeshStandardMaterial {
  const key = `${color[0].toFixed(3)}:${color[1].toFixed(3)}:${color[2].toFixed(3)}`;
  const cached = materialCache.get(key);
  if (cached) return cached;
  const r = Math.min(1, Math.max(0, color[0]));
  const g = Math.min(1, Math.max(0, color[1]));
  const b = Math.min(1, Math.max(0, color[2]));
  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(r, g, b),
    roughness: 0.36,
    metalness: 0.22,
    envMapIntensity: 0.9,
  });
  // Franka status LED (green material in the Menagerie model)
  if (g > 0.8 && r < 0.2 && b < 0.2) {
    mat.emissive = new THREE.Color(0x0fbf3a);
    mat.emissiveIntensity = 0.8;
    mat.roughness = 0.3;
  }
  materialCache.set(key, mat);
  return mat;
}

const LINK_RADII = [0.055, 0.052, 0.052, 0.048, 0.042, 0.038, 0.034, 0.03, 0.022, 0.02, 0.02];
const FALLBACK_BODIES = [
  "link0", "link1", "link2", "link3", "link4", "link5", "link6", "link7", "hand", "left_finger", "right_finger",
];
const OBJECT_COLORS: Record<string, string> = {
  red: "#d93a3a",
  blue: "#3b74e8",
  green: "#22c55e",
  yellow: "#eab308",
};

/** Deterministic procedural wood texture for the tabletop (canvas -> texture). */
function makeWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0, "#a88964");
    grad.addColorStop(0.35, "#94764f");
    grad.addColorStop(0.65, "#a68761");
    grad.addColorStop(1, "#8f714c");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    // deterministic pseudo-random grain
    let seed = 20261221;
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < 180; i++) {
      const x0 = rnd() * 512;
      const amp = 3 + rnd() * 8;
      const freq = 0.006 + rnd() * 0.012;
      const phase = rnd() * Math.PI * 2;
      ctx.beginPath();
      ctx.strokeStyle = `rgba(${70 + Math.floor(rnd() * 35)}, ${48 + Math.floor(rnd() * 25)}, ${26 + Math.floor(rnd() * 15)}, ${0.04 + rnd() * 0.09})`;
      ctx.lineWidth = 0.6 + rnd() * 1.8;
      for (let y = 0; y <= 512; y += 8) {
        const x = x0 + Math.sin(y * freq * 6.283 + phase) * amp;
        if (y === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    for (let i = 0; i < 3; i++) {
      const y = 80 + i * 170 + rnd() * 30;
      ctx.fillStyle = `rgba(60, 40, 22, ${0.05 + rnd() * 0.04})`;
      ctx.fillRect(0, y, 512, 2 + rnd() * 3);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

interface SceneRefs {
  renderer: THREE.WebGLRenderer | null;
  scene: THREE.Scene | null;
  camera: THREE.PerspectiveCamera | null;
  controls: OrbitControls | null;
  staticGroup: THREE.Group | null;
  objectGroup: THREE.Group | null;
  layerGroup: THREE.Group | null;
  bodyGroups: Map<string, THREE.Group>;
  spheres: THREE.Mesh[];
  rods: THREE.Mesh[];
  objects: Map<string, { mesh: THREE.Mesh; edges: THREE.LineSegments; axes: THREE.AxesHelper | null }>;
  objectAxes: Map<string, THREE.AxesHelper>;
  ghosts: Map<string, { marker: THREE.Mesh; link: THREE.Line }>;
  tcpAxes: THREE.AxesHelper | null;
  tcpMarker: THREE.Mesh | null;
  trail: THREE.Line | null;
  trailPoints: THREE.Vector3[];
  raf: number;
  container: HTMLDivElement | null;
  cubeSize: number;
  meshesLoaded: boolean;
  useFallback: boolean;
  disposed: boolean;
  envRT: THREE.WebGLRenderTarget | null;
  woodTexture: THREE.CanvasTexture | null;
}

/** Explainability overlays that can be toggled on the Scene page. */
export interface SceneLayers {
  tcpAxes?: boolean;
  objectAxes?: boolean;
  tcpTrail?: boolean;
  visionGhost?: boolean;
}

const MAX_TRAIL_POINTS = 900;

export default function SceneView({
  state,
  scene,
  height = "100%",
  layers,
}: {
  state: AppState | null;
  scene: SceneInfo | null;
  height?: string;
  layers?: SceneLayers;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState<{ loaded: number; total: number } | null>(null);
  const [meshTick, setMeshTick] = useState(0);
  const stateRef = useRef<AppState | null>(state);
  stateRef.current = state;
  const layersRef = useRef<SceneLayers>(layers ?? {});
  layersRef.current = layers ?? {};

  const ref = useRef<SceneRefs>({
    renderer: null,
    scene: null,
    camera: null,
    controls: null,
    staticGroup: null,
    objectGroup: null,
    layerGroup: null,
    bodyGroups: new Map(),
    spheres: [],
    rods: [],
    objects: new Map(),
    objectAxes: new Map(),
    ghosts: new Map(),
    tcpAxes: null,
    tcpMarker: null,
    trail: null,
    trailPoints: [],
    raf: 0,
    container: null,
    cubeSize: 0.04,
    meshesLoaded: false,
    useFallback: false,
    disposed: false,
    envRT: null,
    woodTexture: null,
  });

  // ------------------------------------------------------------------ one-time renderer setup
  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;
    const r = ref.current;
    r.container = container;
    r.disposed = false;
    r.meshesLoaded = false;
    r.useFallback = false;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 520);
    renderer.setClearColor(0x0a1017, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene3 = new THREE.Scene();
    scene3.background = new THREE.Color(0x0a1017);
    scene3.fog = new THREE.Fog(0x0a1017, 3.4, 8.0);
    const camera = new THREE.PerspectiveCamera(40, (container.clientWidth || 800) / (container.clientHeight || 520), 0.02, 30);
    camera.position.set(1.66, 1.62, 0.12);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0.30, 0.38, 0.0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 0.4;
    controls.maxDistance = 5.0;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.update();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene3.environment = envRT.texture;
    pmrem.dispose();
    r.envRT = envRT;

    scene3.add(new THREE.HemisphereLight(0xcfe0ff, 0x1a222c, 0.45));
    const keyLight = new THREE.DirectionalLight(0xfff1df, 2.3);
    keyLight.position.set(1.45, 2.35, 1.35);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 0.2;
    keyLight.shadow.camera.far = 7;
    keyLight.shadow.camera.left = -1.2;
    keyLight.shadow.camera.right = 1.2;
    keyLight.shadow.camera.top = 1.2;
    keyLight.shadow.camera.bottom = -1.2;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.015;
    keyLight.target.position.set(0.5, 0.25, 0.0);
    scene3.add(keyLight);
    scene3.add(keyLight.target);
    const fillLight = new THREE.DirectionalLight(0x7aa2ff, 0.32);
    fillLight.position.set(-1.6, 1.4, -1.5);
    scene3.add(fillLight);
    const rimLight = new THREE.DirectionalLight(0xffd7a8, 0.28);
    rimLight.position.set(0.1, 1.1, -1.9);
    scene3.add(rimLight);

    // Floor plane at robot z = -0.01 (matches the MuJoCo scene floor)
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(6, 6),
      new THREE.MeshStandardMaterial({ color: 0x101922, roughness: 0.88, metalness: 0.06 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0.4, -0.012, 0.0);
    floor.receiveShadow = true;
    scene3.add(floor);
    const grid = new THREE.GridHelper(3.6, 36, 0x24364a, 0x16222f);
    grid.position.set(0.45, -0.006, 0.0);
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.38;
    scene3.add(grid);

    const axes = new THREE.AxesHelper(0.16);
    axes.position.set(0, 0.004, 0);
    scene3.add(axes);

    const staticGroup = new THREE.Group();
    scene3.add(staticGroup);
    const objectGroup = new THREE.Group();
    scene3.add(objectGroup);
    const layerGroup = new THREE.Group();
    scene3.add(layerGroup);

    // Explainability layers: TCP frame, TCP trail, per-object frames and vision-belief ghosts.
    const tcpAxes = new THREE.AxesHelper(0.07);
    tcpAxes.visible = false;
    layerGroup.add(tcpAxes);
    const tcpMarker = new THREE.Mesh(
      new THREE.SphereGeometry(0.009, 18, 12),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.92 }),
    );
    tcpMarker.visible = false;
    layerGroup.add(tcpMarker);
    const trailGeo = new THREE.BufferGeometry();
    trailGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(MAX_TRAIL_POINTS * 3), 3));
    const trail = new THREE.Line(
      trailGeo,
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.8 }),
    );
    trail.frustumCulled = false;
    trail.visible = false;
    layerGroup.add(trail);

    // Fallback stick-figure robot (only shown if the visual mesh assets cannot be loaded)
    const fallbackMat = new THREE.MeshStandardMaterial({ color: 0xd7dde6, roughness: 0.5, metalness: 0.2 });
    const jointMat = new THREE.MeshStandardMaterial({ color: 0x2f6bd8, roughness: 0.4, metalness: 0.3 });
    for (let i = 0; i < FALLBACK_BODIES.length; i++) {
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), i % 2 === 0 ? jointMat : fallbackMat);
      sphere.visible = false;
      sphere.castShadow = true;
      scene3.add(sphere);
      r.spheres.push(sphere);
    }
    const rodGeo = new THREE.CylinderGeometry(1, 1, 1, 12);
    for (let i = 0; i < FALLBACK_BODIES.length - 1; i++) {
      const rod = new THREE.Mesh(rodGeo, fallbackMat);
      rod.visible = false;
      rod.castShadow = true;
      scene3.add(rod);
      r.rods.push(rod);
    }

    r.renderer = renderer;
    r.scene = scene3;
    r.camera = camera;
    r.controls = controls;
    r.staticGroup = staticGroup;
    r.objectGroup = objectGroup;
    r.layerGroup = layerGroup;
    r.tcpAxes = tcpAxes;
    r.tcpMarker = tcpMarker;
    r.trail = trail;
    r.trailPoints = [];

    const resize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 520;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    const animate = () => {
      r.raf = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene3, camera);
    };
    animate();

    return () => {
      r.disposed = true;
      cancelAnimationFrame(r.raf);
      observer.disconnect();
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) container.removeChild(renderer.domElement);
      r.objects.clear();
      r.bodyGroups.clear();
      r.objectAxes.clear();
      r.ghosts.clear();
      r.spheres = [];
      r.rods = [];
      r.trailPoints = [];
      r.meshesLoaded = false;
      r.useFallback = false;
      if (r.envRT) {
        r.envRT.dispose();
        r.envRT = null;
      }
      if (r.woodTexture) {
        r.woodTexture.dispose();
        r.woodTexture = null;
      }
    };
  }, []);

  // ------------------------------------------------------------------ load real Panda visual meshes
  useEffect(() => {
    const r = ref.current;
    let cancelled = false;
    api
      .getRobotVisual()
      .then(async (manifest) => {
        if (cancelled || r.disposed || !r.scene) return;
        const files = Array.from(new Set(manifest.geoms.map((g) => g.mesh)));
        setLoading({ loaded: 0, total: files.length });
        let loadedFiles = 0;
        await Promise.all(
          files.map(async (file) => {
            try {
              const geometries = await loadObjGeometries(`${manifest.asset_base}/${file}`);
              if (cancelled || r.disposed) return;
              for (const spec of manifest.geoms.filter((g) => g.mesh === file)) {
                let group = r.bodyGroups.get(spec.body);
                if (!group) {
                  group = new THREE.Group();
                  group.name = spec.body;
                  r.scene?.add(group);
                  r.bodyGroups.set(spec.body, group);
                }
                const material = materialFor(spec.color);
                const localPos = toThreeVec(spec.pos);
                const localQuat = toThreeQuat(spec.quat);
                for (const geometry of geometries) {
                  const mesh = new THREE.Mesh(geometry, material);
                  mesh.position.copy(localPos);
                  mesh.quaternion.copy(localQuat);
                  mesh.castShadow = true;
                  mesh.receiveShadow = true;
                  group.add(mesh);
                }
              }
            } catch (err) {
              console.warn(`failed to load robot mesh ${file}`, err);
            } finally {
              loadedFiles += 1;
              if (!cancelled && !r.disposed) setLoading({ loaded: loadedFiles, total: files.length });
            }
          }),
        );
        if (cancelled || r.disposed) return;
        r.meshesLoaded = r.bodyGroups.size > 0;
        setLoading(null);
        setMeshTick((t) => t + 1);
      })
      .catch((err) => {
        console.warn("robot visual manifest unavailable, falling back to simple skeleton", err);
        if (cancelled || r.disposed) return;
        r.useFallback = true;
        setLoading(null);
        setMeshTick((t) => t + 1);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // ------------------------------------------------------------------ static scene
  useEffect(() => {
    const r = ref.current;
    if (!r.staticGroup || !scene) return;
    const group = r.staticGroup;
    while (group.children.length) {
      const child = group.children.pop();
      child?.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
      });
    }
    r.cubeSize = scene.cube_size;

    if (r.woodTexture) {
      r.woodTexture.dispose();
      r.woodTexture = null;
    }

    const addRounded = (center: number[], size: number[], material: THREE.Material, radius = 0.004, edge = false) => {
      const rad = Math.min(radius, Math.min(size[0], size[1], size[2]) * 0.45);
      const geo = new RoundedBoxGeometry(size[0], size[2], size[1], 2, rad);
      const mesh = new THREE.Mesh(geo, material);
      mesh.position.copy(toThreePos(center));
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      if (edge) {
        const lines = new THREE.LineSegments(
          new THREE.EdgesGeometry(geo),
          new THREE.LineBasicMaterial({ color: 0x0b1118, transparent: true, opacity: 0.28 }),
        );
        lines.position.copy(mesh.position);
        group.add(lines);
      }
      return mesh;
    };

    // Table: top surface at robot z = 0.40, footprint x [0.18, 1.02], y [-0.55, 0.55]
    // Rendered as a wooden slab on a dark metal frame (same top plane / footprint as the physics table).
    const woodTexture = makeWoodTexture();
    r.woodTexture = woodTexture;
    const tableMat = new THREE.MeshStandardMaterial({ map: woodTexture, roughness: 0.62, metalness: 0.04 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x2a3441, roughness: 0.4, metalness: 0.72 });
    const slab = new THREE.Mesh(new RoundedBoxGeometry(0.84, 0.04, 1.10, 3, 0.012), tableMat);
    slab.position.copy(toThreePos([0.60, 0.0, 0.38]));
    slab.castShadow = true;
    slab.receiveShadow = true;
    group.add(slab);
    const apron = new THREE.Mesh(new RoundedBoxGeometry(0.72, 0.035, 0.96, 2, 0.008), darkMetal);
    apron.position.copy(toThreePos([0.60, 0.0, 0.342]));
    apron.castShadow = true;
    apron.receiveShadow = true;
    group.add(apron);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const leg = new THREE.Mesh(new RoundedBoxGeometry(0.045, 0.372, 0.045, 2, 0.006), darkMetal);
        leg.position.copy(toThreePos([0.60 + sx * 0.36, sy * 0.49, 0.174]));
        leg.castShadow = true;
        leg.receiveShadow = true;
        group.add(leg);
      }
    }

    const rightBinMat = new THREE.MeshStandardMaterial({ color: 0x2f8a48, roughness: 0.38, metalness: 0.12 });
    const leftBinMat = new THREE.MeshStandardMaterial({ color: 0x77818f, roughness: 0.4, metalness: 0.28 });
    for (const [name, bin] of Object.entries(scene.bins)) {
      const material = name === "right_bin" ? rightBinMat : leftBinMat;
      const c = bin.center;
      const floorH = bin.floor_top_z - c[2];
      addRounded([c[0], c[1], c[2] + floorH / 2], [0.16, 0.16, floorH], material, 0.002);
      const wallH = bin.wall_top_z - bin.floor_top_z;
      const wallY = bin.floor_top_z + wallH / 2;
      const half = bin.inner_half;
      const wallX = 2 * half;
      addRounded([c[0] + half, c[1], wallY], [0.008, wallX + 0.008, wallH], material, 0.002);
      addRounded([c[0] - half, c[1], wallY], [0.008, wallX + 0.008, wallH], material, 0.002);
      addRounded([c[0], c[1] + half, wallY], [wallX, 0.008, wallH], material, 0.002);
      addRounded([c[0], c[1] - half, wallY], [wallX, 0.008, wallH], material, 0.002);
    }

    const obstacleMat = new THREE.MeshStandardMaterial({ color: 0x8d96a6, roughness: 0.62, metalness: 0.18 });
    for (const obstacle of Object.values(scene.obstacles)) {
      addRounded(
        obstacle.position,
        [2 * obstacle.half_extents[0], 2 * obstacle.half_extents[1], 2 * obstacle.half_extents[2]],
        obstacleMat,
        0.008,
        true,
      );
    }
  }, [scene]);

  // ------------------------------------------------------------------ dynamic robot + world objects
  useEffect(() => {
    const r = ref.current;
    if (!r.scene) return;
    const robotState = state?.robot ?? stateRef.current?.robot ?? null;
    const links = robotState?.links ?? [];

    if (r.meshesLoaded) {
      for (const sphere of r.spheres) sphere.visible = false;
      for (const rod of r.rods) rod.visible = false;
      for (const link of links) {
        const group = r.bodyGroups.get(link.name);
        if (!group) continue;
        group.position.copy(toThreePos(link.position));
        group.quaternion.copy(toThreeQuat(link.quaternion));
      }
    } else if (r.useFallback) {
      // Simple capsule skeleton fallback when visual meshes are unavailable
      const pts = links.map((l) => toThreePos(l.position));
      for (let i = 0; i < r.spheres.length; i++) {
        const sphere = r.spheres[i];
        if (i < pts.length) {
          sphere.visible = true;
          sphere.position.copy(pts[i]);
          sphere.scale.setScalar(LINK_RADII[i] ?? 0.03);
        } else {
          sphere.visible = false;
        }
      }
      for (let i = 0; i < r.rods.length; i++) {
        const rod = r.rods[i];
        if (i + 1 < pts.length) {
          const a = pts[i];
          const b = pts[i + 1];
          const dir = new THREE.Vector3().subVectors(b, a);
          const len = dir.length();
          if (len > 1e-5) {
            rod.visible = true;
            rod.position.copy(a).addScaledVector(dir, 0.5);
            rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
            const radius = Math.max(0.016, (LINK_RADII[i] || 0.04) * 0.5);
            rod.scale.set(radius, len, radius);
          } else {
            rod.visible = false;
          }
        } else {
          rod.visible = false;
        }
      }
    }

    // ------------------------------------------------------------------ scene objects
    // Cubes are drawn from the MuJoCo ground truth (physics.objects) so a grasped cube really
    // travels with the gripper instead of being re-attached by a display hack. The world-model
    // belief (vision estimate) is rendered separately as an optional ghost marker.
    const beliefObjects = state?.world?.objects ?? stateRef.current?.world?.objects ?? [];
    const physicsObjects = state?.physics?.objects ?? stateRef.current?.physics?.objects ?? [];
    const physicsById = new Map(physicsObjects.map((o) => [o.id, o]));
    const beliefById = new Map(beliefObjects.map((o) => [o.id, o]));
    const seen = new Set<string>();

    for (const [id, physical] of physicsById) {
      seen.add(id);
      let entry = r.objects.get(id);
      if (!entry) {
        const size = r.cubeSize || 0.04;
        const geo = new RoundedBoxGeometry(size, size, size, 2, 0.0035);
        const mat = new THREE.MeshStandardMaterial({
          color: OBJECT_COLORS[physical.color || ""] || 0x9ca3af,
          roughness: 0.32,
          metalness: 0.06,
          transparent: true,
          opacity: 1,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        const edges = new THREE.LineSegments(
          new THREE.EdgesGeometry(geo),
          new THREE.LineBasicMaterial({ color: 0x0b1118, transparent: true, opacity: 0.4 }),
        );
        r.objectGroup?.add(mesh);
        r.objectGroup?.add(edges);
        entry = { mesh, edges, axes: null };
        r.objects.set(id, entry);
      }
      entry.mesh.position.copy(toThreePos(physical.position));
      entry.mesh.quaternion.copy(toThreeQuat(physical.quaternion));
      entry.edges.position.copy(entry.mesh.position);
      entry.edges.quaternion.copy(entry.mesh.quaternion);
      const belief = beliefById.get(id);
      const mat = entry.mesh.material as THREE.MeshStandardMaterial;
      mat.color.set(OBJECT_COLORS[physical.color || belief?.color || ""] || 0x9ca3af);
      mat.opacity = belief?.status === "missing" ? 0.35 : 1;
      entry.mesh.visible = true;
      entry.edges.visible = belief?.status !== "missing";

      // Object body frame (from the physics quaternion).
      if (layersRef.current.objectAxes) {
        let axes = r.objectAxes.get(id);
        if (!axes) {
          axes = new THREE.AxesHelper(0.045);
          r.layerGroup?.add(axes);
          r.objectAxes.set(id, axes);
        }
        axes.position.copy(entry.mesh.position);
        axes.quaternion.copy(entry.mesh.quaternion);
        axes.visible = true;
      } else {
        const axes = r.objectAxes.get(id);
        if (axes) axes.visible = false;
      }
    }

    // Belief-only objects (detected but without a physics counterpart) still get a marker.
    for (const belief of beliefObjects) {
      if (seen.has(belief.id)) continue;
      seen.add(belief.id);
      let entry = r.objects.get(belief.id);
      if (!entry) {
        const size = r.cubeSize || 0.04;
        const geo = new RoundedBoxGeometry(size, size, size, 2, 0.0035);
        const mat = new THREE.MeshStandardMaterial({
          color: OBJECT_COLORS[belief.color || ""] || 0x9ca3af,
          roughness: 0.32,
          metalness: 0.06,
          transparent: true,
          opacity: 0.45,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.castShadow = true;
        const edges = new THREE.LineSegments(
          new THREE.EdgesGeometry(geo),
          new THREE.LineBasicMaterial({ color: 0x0b1118, transparent: true, opacity: 0.4 }),
        );
        r.objectGroup?.add(mesh);
        r.objectGroup?.add(edges);
        entry = { mesh, edges, axes: null };
        r.objects.set(belief.id, entry);
      }
      entry.mesh.position.copy(toThreePos(belief.position));
      entry.edges.position.copy(entry.mesh.position);
      const mat = entry.mesh.material as THREE.MeshStandardMaterial;
      mat.color.set(OBJECT_COLORS[belief.color || ""] || 0x9ca3af);
      mat.opacity = 0.45;
      entry.mesh.visible = true;
      entry.edges.visible = true;
    }

    for (const [id, entry] of r.objects) {
      if (!seen.has(id)) {
        entry.mesh.visible = false;
        entry.edges.visible = false;
      }
    }

    // ------------------------------------------------------------------ explainability layers
    const layerFlags = layersRef.current;
    const ee = robotState?.ee ?? null;
    if (r.tcpAxes) {
      r.tcpAxes.visible = Boolean(layerFlags.tcpAxes && ee);
      if (ee) {
        r.tcpAxes.position.copy(toThreePos(ee.position));
        r.tcpAxes.quaternion.copy(toThreeQuat(ee.quaternion));
      }
    }
    if (r.tcpMarker) {
      r.tcpMarker.visible = Boolean(layerFlags.tcpAxes && ee);
      if (ee) {
        r.tcpMarker.position.copy(toThreePos(ee.position));
        const grasping = Boolean(robotState?.gripper?.is_grasping);
        (r.tcpMarker.material as THREE.MeshBasicMaterial).color.set(grasping ? 0x22c55e : 0x38bdf8);
      }
    }
    if (r.trail) {
      r.trail.visible = Boolean(layerFlags.tcpTrail);
      if (layerFlags.tcpTrail && ee) {
        const p = toThreePos(ee.position);
        const last = r.trailPoints[r.trailPoints.length - 1];
        if (!last || last.distanceTo(p) > 0.002) {
          r.trailPoints.push(p.clone());
          if (r.trailPoints.length > MAX_TRAIL_POINTS) r.trailPoints.shift();
        }
        const attr = r.trail.geometry.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < MAX_TRAIL_POINTS; i++) {
          const pt = r.trailPoints[Math.min(i, r.trailPoints.length - 1)] ?? p;
          attr.setXYZ(i, pt.x, pt.y, pt.z);
        }
        attr.needsUpdate = true;
        r.trail.geometry.setDrawRange(0, Math.max(r.trailPoints.length, 1));
      }
    }
    // Vision-belief ghost: marker at the estimated position + line to the physics truth.
    for (const [id, physical] of physicsById) {
      const belief = beliefById.get(id);
      let ghost = r.ghosts.get(id);
      if (!belief) {
        if (ghost) {
          ghost.marker.visible = false;
          ghost.link.visible = false;
        }
        continue;
      }
      if (!ghost) {
        const marker = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.016, 0),
          new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.95 }),
        );
        const link = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]),
          new THREE.LineDashedMaterial({ color: 0xf59e0b, dashSize: 0.012, gapSize: 0.008 }),
        );
        r.layerGroup?.add(marker);
        r.layerGroup?.add(link);
        ghost = { marker, link };
        r.ghosts.set(id, ghost);
      }
      ghost.marker.visible = Boolean(layerFlags.visionGhost);
      ghost.link.visible = Boolean(layerFlags.visionGhost);
      if (layerFlags.visionGhost) {
        ghost.marker.position.copy(toThreePos(belief.position));
        const attr = ghost.link.geometry.getAttribute("position") as THREE.BufferAttribute;
        attr.setXYZ(0, ghost.marker.position.x, ghost.marker.position.y, ghost.marker.position.z);
        attr.setXYZ(1, ...toThreePos(physical.position).toArray());
        attr.needsUpdate = true;
        ghost.link.computeLineDistances();
      }
    }
  }, [state?.robot, state?.world, state?.physics, meshTick]);

  return (
    <div className="scene-root" style={{ height }}>
      <div className="scene-canvas" ref={rootRef} />
      {loading && (
        <div className="mesh-loading">
          <span className="spinner small" /> 正在加载 Panda 三维模型 {loading.loaded}/{loading.total}
        </div>
      )}
    </div>
  );
}

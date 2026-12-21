"""Exception hierarchy. Every failure carries an explicit, machine-readable reason."""

from __future__ import annotations


class ERLException(Exception):
    """Base class for all project errors."""

    def __init__(self, message: str, *, code: str | None = None, details: dict | None = None) -> None:
        super().__init__(message)
        self.message = message
        self.code = code or self.__class__.__name__
        self.details = details or {}

    def to_dict(self) -> dict:
        return {"code": self.code, "message": self.message, "details": self.details}


class ConfigError(ERLException):
    pass


class InterfaceError(ERLException):
    pass


class SimulationError(ERLException):
    pass


class HardwareError(ERLException):
    pass


class KinematicsError(ERLException):
    pass


class IKFailureError(KinematicsError):
    pass


class ControlError(ERLException):
    pass


class CollisionError(ERLException):
    pass


class PlanningError(ERLException):
    pass


class TrajectoryError(ERLException):
    pass


class PerceptionError(ERLException):
    pass


class TransformLookupError(ERLException):
    pass


class SafetyError(ERLException):
    pass


class JointLimitError(SafetyError):
    pass


class TaskError(ERLException):
    pass


class SkillError(ERLException):
    pass

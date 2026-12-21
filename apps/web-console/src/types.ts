export interface LinkPose {
  name: string;
  position: [number, number, number];
  quaternion: [number, number, number, number];
}

export interface RobotState {
  id: string;
  name: string;
  model: string;
  q: number[];
  qd: number[];
  tau: number[];
  ee: { position: number[]; quaternion: number[]; frame_id: string } | null;
  gripper: { opening: number; max_opening: number; is_grasping: boolean; effort: number };
  links: LinkPose[];
  joint_names: string[];
  timestamp: number;
}

export interface WorldObject {
  id: string;
  category: string;
  color: string | null;
  position: [number, number, number];
  confidence: number;
  status: string;
  source: string;
}

export interface SimulationState {
  state: "running" | "paused" | "stopped";
  paused: boolean;
  estopped: boolean;
  stop_reason: string | null;
  stop_count: number;
  sim_time: number;
  realtime: boolean;
  physics_hz: number;
  control_hz: number;
  perception_mode: string;
  seed: number | null;
  scene: string;
}

export interface TaskStep {
  index?: number;
  skill: string;
  params?: Record<string, unknown>;
  success: boolean;
  failure_reason: string | null;
  message: string;
  sim_duration: number;
  wall_duration?: number;
  recovery?: boolean;
  outputs?: Record<string, unknown>;
}

export interface TaskSummary {
  id: string;
  task_type: string;
  parameters: Record<string, unknown>;
  instruction: string;
  parse_source?: string;
  status: string;
  success: boolean | null;
  failure_reason: string | null;
  message: string;
  created_at?: number;
  started_at?: number | null;
  finished_at?: number | null;
  sim_duration?: number | null;
  steps_count?: number;
  recording_dir?: string | null;
  steps?: TaskStep[];
  metrics?: Record<string, unknown>;
}

export interface PhysicsObject {
  id: string;
  color: string;
  position: [number, number, number];
  quaternion: [number, number, number, number];
}

export interface AppState {
  ready: boolean;
  simulation: SimulationState;
  robot: RobotState | null;
  world: {
    scene_id: string;
    version: number;
    objects: WorldObject[];
    obstacles: { id: string; position: number[]; size: number[] }[];
    robot: { status: string; holding_object: string | null };
  };
  /** MuJoCo ground truth, used for faithful 3D rendering only (never for decisions). */
  physics?: { source: string; objects: PhysicsObject[] };
  active_task: TaskSummary | null;
  tasks: TaskSummary[];
  server_time: number;
}

export interface TraceEvent {
  event_id?: number;
  timestamp: number;
  wall_time: number;
  kind: string;
  name: string;
  run_id: string;
  data: Record<string, unknown>;
}

export interface SceneInfo {
  scene_id: string;
  table_top_z: number;
  cube_size: number;
  objects: Record<string, { category: string; color: string }>;
  bins: Record<string, { center: number[]; inner_half: number; floor_top_z: number; wall_top_z: number }>;
  obstacles: Record<string, { position: number[]; half_extents: number[] }>;
  cameras: string[];
}

export interface SystemInfo {
  name: string;
  version: string;
  perception_mode: string;
  realtime: boolean;
  record: boolean;
  recordings_dir: string;
  skills: string[];
  task_types: string[];
  task_definitions: Record<string, { description: string; required_parameters: string[]; steps: string[] }>;
  robot: { id: string; name: string; dof: number; capabilities: string[] };
}

export interface RecordingInfo {
  name: string;
  run_id: string;
  task_type: string;
  instruction: string;
  parameters: Record<string, unknown>;
  status: string;
  success: boolean;
  failure_reason: string | null;
  message: string;
  perception_mode: string;
  seed: number | null;
  created_wall_time: number;
  sim_duration: number;
  steps: number;
  events: number | null;
  states: number | null;
  recording_dir: string;
}

export interface PlanPreviewResult {
  success: boolean;
  message: string;
  iterations: number;
  planning_time: number;
  planning_wall_time: number;
  waypoints: number;
  tree_nodes: number;
  target: { position: number[]; quaternion: number[] };
  start_q: number[];
  goal_q: number[] | null;
  path: number[][];
  trajectory_duration?: number;
  edges_valid?: boolean;
  max_waypoint_step?: number;
}

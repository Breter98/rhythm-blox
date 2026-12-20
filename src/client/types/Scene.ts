export type Scene = { on_scene_start: () => void; while_scene_running: () => void; on_hit: () => void;  on_scene_end: () => void };

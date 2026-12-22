export type Scene = {
	on_scene_start: () => void;
	while_scene_running: (bpm: number | undefined) => void;
	on_cue: (bpm: number | undefined) => void;
	on_hit: () => void;
	on_scene_end: () => void;
};

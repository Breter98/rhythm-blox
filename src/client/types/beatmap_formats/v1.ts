export type BeatEvent =
	| { at_beat: number; type: "hit"; strength: "hard" | "normal" } | { at_beat: number; type: "stage" | "sound", strength: never };

export type Beatmap = {
	metadata: {
		bpm: number;
		name: string;
		description: string;
		artist: string;
		song: `rbxassetid://${number}` | `rbxasset://${string}`;
		difficulty: "auto" | number; // Automatic difficulty detection (soon!) or an override
		author: string; // who made the chart
		format_version: `v1`;
	};
	events: BeatEvent[];
};

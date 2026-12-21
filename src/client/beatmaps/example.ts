import { Beatmap } from "client/types/beatmap_formats/v1"

export const example: Beatmap = {
	metadata: {
		bpm: 128,
		name: "Scientists",
		description: "Reveal the Hi",
		artist: "The scientist that revealed.",
		song: "rbxassetid://2976123",
		difficulty: "auto",
		author: "Me",
		format_version: "v1",
	},
	events: [
		{ at_beat: 1, type: "hit", strength: "normal" },
		{ at_beat: 2, type: "hit", strength: "normal" },
		{ at_beat: 3, type: "hit", strength: "hard" },
		{ at_beat: 4, type: "hit", strength: "normal" },
		{ at_beat: 5, type: "hit", strength: "normal" },
		{ at_beat: 6, type: "hit", strength: "hard" },
		{ at_beat: 7, type: "hit", strength: "normal" },
		{ at_beat: 8, type: "hit", strength: "normal" },
		{ at_beat: 9, type: "hit", strength: "hard" },
		{ at_beat: 10, type: "hit", strength: "normal" },
		{ at_beat: 11, type: "hit", strength: "normal" },
		{ at_beat: 12, type: "hit", strength: "hard" },
		{ at_beat: 13, type: "hit", strength: "normal" },
		{ at_beat: 14, type: "hit", strength: "normal" },
		{ at_beat: 15, type: "hit", strength: "hard" },
		{ at_beat: 16, type: "hit", strength: "normal" },
		{ at_beat: 17, type: "hit", strength: "normal" },
		{ at_beat: 18, type: "hit", strength: "hard" },
	],
}

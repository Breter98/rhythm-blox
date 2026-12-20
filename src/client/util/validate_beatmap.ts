import { Beatmap } from "client/types/beatmap_formats/v1";

export function validate_beatmap(beatmap: Beatmap): boolean {
	// check if all notes are in order
	for (let i = 1; i < beatmap.events.size(); i++) {
		if (!beatmap.events[i]) {
			break;
		}
		const last_i = i - 1;
		if (!(beatmap.events[last_i].at_beat < beatmap.events[i].at_beat)) {
			return false;
		}
	}
	return true;
}

import { TIMING_WINDOWS } from "client/constants/TIMING_WINDOWS";
import { Judgement } from "client/types/Judgement";
import { Timing } from "client/types/Timing";

export function get_judgement(note_at: number, hit_at: number): [Judgement, Timing] {
	const delta = note_at - hit_at * 1000
	const abs = math.abs(delta);

	const timing = (delta === abs) ? "early" : "late"

	// there's probably a way cleaner way to do this :broken_heart:
	if (abs < TIMING_WINDOWS.perfect) return ["perfect", timing];
	if (abs < TIMING_WINDOWS.great) return ["great", timing];
	if (abs < TIMING_WINDOWS.ok) return ["ok", timing];
	if (abs < TIMING_WINDOWS.bad) return ["bad", timing];
	return ["miss", timing];
}

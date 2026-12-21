import { TIMING_WINDOWS } from "client/constants/TIMING_WINDOWS";
import { Judgement } from "client/types/Judgement";

export function get_judgement(note_at: number, hit_at: number): Judgement {
	const abs = math.abs(note_at - hit_at) * 1000;
	print(abs)
	// there's probably a way cleaner way to do this :broken_heart:
	if (abs < TIMING_WINDOWS.perfect) return "perfect";
	if (abs < TIMING_WINDOWS.great) return "great";
	if (abs < TIMING_WINDOWS.ok) return "ok";
	if (abs < TIMING_WINDOWS.bad) return "bad";
	return "miss";
}

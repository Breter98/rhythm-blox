import { example } from "./beatmaps/example";
import { judge_hit_against_earliest_note, start_beatmap } from "./chart/chart_util";

(async () => {
	await Promise.delay(3)
	start_beatmap(example)
})()

// ts is so goofy but it's the only way to keep the tc happy
const inputs_folder = script?.Parent?.WaitForChild("inputs") as Folder
const play_context = inputs_folder?.WaitForChild("play_context") as InputContext
const hit_action = play_context.WaitForChild("hit") as InputAction

hit_action.Pressed.Connect(() => {
	const [judgement, timing] = judge_hit_against_earliest_note()
	print(judgement)
	print(timing)
})

import Object from "@rbxts/object-utils";
import { RunService } from "@rbxts/services";
import { TIMING_WINDOWS } from "client/constants/TIMING_WINDOWS";
import { get_judgement } from "client/judgement/get_judgement";
import { BeatEvent, Beatmap } from "client/types/beatmap_formats/v1";
import { Judgement } from "client/types/Judgement";

let playing_chart: Beatmap

function beat_to_second(bpm: number, beat: number): number {
	return (60 / bpm) * beat
}

type TransformedBeatmap = Beatmap & { metadata: { transformed: true } }

function transform_beatmap(beatmap: Beatmap): TransformedBeatmap {
	let transformed_beatmap = Object.deepCopy(beatmap) as TransformedBeatmap
	for (let i = 0; i < transformed_beatmap.events.size(); i++) {
		transformed_beatmap.events[i].at_beat = beat_to_second(transformed_beatmap.metadata.bpm, transformed_beatmap.events[i].at_beat)
	}
	transformed_beatmap.metadata.transformed = true
	return transformed_beatmap
}

let earliest_note: BeatEvent | undefined

let offset: number

let dtpause: number = 0
let dt: number

export function start_beatmap(beatmap: Beatmap): void {
	const transformed = transform_beatmap(beatmap)
	let i = 0
	earliest_note = transformed.events?.[i]

	const started_at: number = os.clock()

	while (true) {
		RunService.RenderStepped.Wait()
		dt = os.clock() - started_at + dtpause
		if (earliest_note.at_beat < dt - TIMING_WINDOWS.miss / 1000) {
			i++
			earliest_note = transformed.events?.[i]
			print(`reassigned earliest_note to ${earliest_note}`)
		}
	}
}

export function pause_beatmap(): void {
	const paused_at: number = os.clock()
	while (true) {
		dtpause = os.clock() - paused_at
	}
}

export function resume_beatmap(): void {
	dtpause = 0
}

export function judge_hit_against_earliest_note(): Judgement {
	if (!earliest_note) {
		return "miss"
	}
	return get_judgement(earliest_note.at_beat, dt)
}

import { RunService } from "@rbxts/services"
import { scene as frogs } from "./scenes/frogs"

const scenes = { frogs, /* etc */ }

export type SceneName = keyof typeof scenes

let connection: RBXScriptConnection | undefined = undefined
let last_scene: SceneName | undefined

export async function switch_to_scene(scene: SceneName) {
	if (last_scene) {
		scenes[last_scene].on_scene_end()
	}
	connection?.Disconnect()

	scenes[scene].on_scene_start()
	connection = RunService.Heartbeat.Connect(scenes[scene].while_scene_running)
}

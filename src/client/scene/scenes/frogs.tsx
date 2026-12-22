import React, { createElement, ReactElement } from "@rbxts/react";
import { createPortal, createRoot } from "@rbxts/react-roblox";
import { Players } from "@rbxts/services";
import { Scene } from "client/types/Scene";

function ScreenGui() {
	return (<screengui></screengui>)
}

function Hud(props: {}) {
	return (
		<screengui>
			<textlabel Text={`score: Hi`} Size={new UDim2(0, 200, 0, 50)} />
		</screengui>
	);
}

function Ball(props: {position: UDim2}): ReactElement<Frame> {
	return (<frame Position={props.position} Size={new UDim2(0, 200, 0, 200)} />);
}

const PlayerGui = Players.LocalPlayer.WaitForChild("PlayerGui") as PlayerGui;
let root: ReturnType<typeof createRoot> | undefined;


let i = 1

export const cue_duration = 2 //beats
export const scene: Scene = {
	on_scene_start: () => {
		root = createRoot(new Instance("Folder"));
		root.render(createPortal(<Hud/>, PlayerGui));
	},
	while_scene_running: (bpm) => {
		print(`rendered! ${i}`)
		i++
	},
	on_cue: (bpm) => {
		root?.render(createPortal(<Hud />, PlayerGui))
	},
	on_hit: () => {
		i = 1
	},
	on_scene_end: () => {
		root?.unmount();
		root = undefined;
	},
};

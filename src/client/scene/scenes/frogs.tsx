import React from "@rbxts/react";
import { createPortal, createRoot } from "@rbxts/react-roblox";
import { Players } from "@rbxts/services";
import { Scene } from "client/types/Scene";

function Hud(props: { score: number }) {
	return (
		<screengui>
			<textlabel Text={`score: ${props.score}`} Size={new UDim2(0, 200, 0, 50)} />
		</screengui>
	);
}

const PlayerGui = Players.LocalPlayer.WaitForChild("PlayerGui") as PlayerGui;
let root: ReturnType<typeof createRoot> | undefined;


let i = 1
export const scene: Scene = {
	on_scene_start: () => {
		root = createRoot(new Instance("Folder"));
		root.render(createPortal(<Hud score={0} />, PlayerGui));
	},
	while_scene_running: () => {
		root?.render(createPortal(<Hud score={i} />, PlayerGui))
		print(`rendered! ${i}`)
		i++
	},
	on_hit: () => {
		i = 1
	},
	on_scene_end: () => {
		root?.unmount();
		root = undefined;
	},
};

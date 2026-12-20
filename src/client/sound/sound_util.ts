import { Debris, SoundService } from "@rbxts/services";

import { AssetId } from "client/types/AssetId";

export function create(id: AssetId): Sound {
	const sound = new Instance("Sound");
	sound.SoundId = id;
	sound.Parent = SoundService

	return sound;
}

// do we really need functions for this? well, for consistency, id do it

export function play(sound: Sound): void {
	sound.Play();
}

export function pause(sound: Sound): void {
	sound.Pause();
}

export function del(sound: Sound): void {
	Debris.AddItem(sound, 0);
}

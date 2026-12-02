import type { StorageUnit } from "@aspen-os/platform/server";

let storage: StorageUnit | null = null;

export function setConsoleStorage(unit: StorageUnit): void {
	storage = unit;
}

export function getConsoleStorage(): StorageUnit {
	if (!storage) {
		throw new Error("Console storage unit not initialized");
	}
	return storage;
}

export function resetConsoleRuntime(): void {
	storage = null;
}

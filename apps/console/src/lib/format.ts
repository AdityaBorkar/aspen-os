export function formatTimestamp(value: string | Date): string {
	const date = value instanceof Date ? value : new Date(value);
	if (Number.isNaN(date.getTime())) {
		return "—";
	}
	return `${date.toISOString().slice(0, 19).replace("T", " ")} UTC`;
}

export function plural(count: number, one: string, many = `${one}s`): string {
	return `${count} ${count === 1 ? one : many}`;
}

export function formatBytes(bytes: number | null): string {
	if (bytes === null || bytes <= 0) {
		return bytes === null ? "—" : "0 B";
	}
	const units = ["B", "KB", "MB", "GB", "TB"];
	const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
	return `${(bytes / 1024 ** i).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

export type InfraKind = "control-plane" | "tenant" | "other";

export function formatInfraKind(kind: InfraKind): string {
	return kind === "control-plane" ? "control plane" : kind;
}

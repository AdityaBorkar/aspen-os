export type ThemeMode = "dark" | "light" | "system";

export const THEME_STORAGE_KEY = "aspen_theme";

export function resolveTheme(mode: ThemeMode): "dark" | "light" {
	if (mode !== "system") {
		return mode;
	}
	return globalThis.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function applyTheme(mode: ThemeMode) {
	const root = document.documentElement;
	root.dataset.themeSwitching = "true";
	root.dataset.theme = resolveTheme(mode);
	// Flush styles so the switch lands with transitions suppressed, then re-enable them.
	globalThis.getComputedStyle(root).getPropertyValue("color");
	requestAnimationFrame(() => {
		delete root.dataset.themeSwitching;
	});
}

export function readStoredTheme(): ThemeMode {
	const stored = globalThis.localStorage.getItem(THEME_STORAGE_KEY);
	return stored === "light" || stored === "dark" || stored === "system" ? stored : "dark";
}

export function storeTheme(mode: ThemeMode) {
	globalThis.localStorage.setItem(THEME_STORAGE_KEY, mode);
}

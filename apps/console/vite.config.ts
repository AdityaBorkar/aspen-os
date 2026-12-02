import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

const config = defineConfig({
	plugins: [
		babel({ presets: [reactCompilerPreset()] }),
		devtools(),
		nitro({
			rollupConfig: { external: [/^@sentry\//, "@aspen-os/platform", "@aspen-os/console"] },
		}),
		tailwindcss(),
		tanstackStart(),
		viteReact(),
	],
	resolve: { tsconfigPaths: true },
	ssr: { external: ["@aspen-os/platform", "@aspen-os/console", "pg"] },
});

export default config;

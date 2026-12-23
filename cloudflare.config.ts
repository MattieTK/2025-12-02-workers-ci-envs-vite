import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "2025-12-02-workers-ci-envs-vite",
		compatibilityDate: "2025-09-02",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "@tanstack/react-start/server-entry",
		observability: {
			enabled: true,
		},
	},
});

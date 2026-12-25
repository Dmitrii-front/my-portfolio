import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

export default defineConfig({
	root: fileURLToPath(new URL(".", import.meta.url)),
	publicDir: false,
	server: {
		host: "127.0.0.1",
		port: 4317,
		strictPort: true,
		cors: false,
		fs: {
			strict: true,
			allow: [fileURLToPath(new URL("../../", import.meta.url))],
		},
	},
	// Preview is intentionally separate from Next.js; no production route.
});

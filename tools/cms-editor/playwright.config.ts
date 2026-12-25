import { defineConfig } from "@playwright/test";
export default defineConfig({
	testDir: ".",
	testMatch: "editor.spec.ts",
	workers: 1,
	reporter: "list",
	outputDir: "../../test-results/cms-editor",
	use: {
		baseURL: "http://127.0.0.1:4317",
		launchOptions: process.env.CMS_CHROMIUM_PATH
			? {
					executablePath: process.env.CMS_CHROMIUM_PATH,
					args: ["--no-sandbox", "--disable-dev-shm-usage"],
				}
			: undefined,
	},
	projects: [
		{ name: "desktop", use: { viewport: { width: 1440, height: 1000 } } },
		{
			name: "phone",
			use: {
				viewport: { width: 390, height: 844 },
				isMobile: true,
				hasTouch: true,
			},
		},
	],
	webServer: process.env.CMS_SKIP_SERVER
		? undefined
		: {
				command: "npm run cms:demo",
				cwd: new URL("../../", import.meta.url).pathname,
				url: "http://127.0.0.1:4317",
				reuseExistingServer: false,
				timeout: 30_000,
			},
});

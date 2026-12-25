import assert from "node:assert/strict";
import { chromium, devices } from "@playwright/test";

const origin = process.env.WORKER_PREVIEW_URL || "http://127.0.0.1:3197";
assert(
	["127.0.0.1", "localhost", "[::1]"].includes(new URL(origin).hostname),
	"This check only targets local Worker previews",
);
const browser = await chromium.launch({
	executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
	args: ["--enable-unsafe-swiftshader"],
});
try {
	const page = await browser.newPage({
		...devices["iPhone 13"],
		deviceScaleFactor: 1,
		reducedMotion: "reduce",
	});
	const errors = [];
	page.on("pageerror", (error) => errors.push(error.message));
	assert.equal((await page.goto(new URL("/ru", origin).href))?.status(), 200);
	const hub = page.locator("#product-hub");
	await hub.scrollIntoViewIfNeeded();
	for (const name of ["idea", "development", "ai", "users"]) {
		const target = hub.locator(`.hub-${name}`);
		await target.tap();
		assert.equal(await target.getAttribute("aria-pressed"), "true");
	}
	const stage = hub.locator(".product-hub");
	const before = await stage.boundingBox();
	const products = hub.locator(".hub-products");
	await products.tap();
	const featured = hub.locator("#hub-featured");
	await featured.waitFor({ state: "visible" });
	assert(await products.isVisible());
	assert(await hub.locator(".hub-sculpture").isVisible());
	const after = await stage.boundingBox();
	assert(before && after && Math.abs(before.height - after.height) < 1);
	await featured.getByRole("link", { name: "Pnlwise" }).focus();
	await page.keyboard.press("Escape");
	await featured.waitFor({ state: "hidden" });
	assert(
		await products.evaluate((element) => element === document.activeElement),
	);
	await products.tap();
	await featured.getByRole("link", { name: "Pnlwise" }).tap();
	await page.waitForURL(/\/ru#work-pnlwise$/);
	assert.equal(
		await page.locator(".device-showcase").getAttribute("data-project"),
		"pnlwise",
	);
	assert(
		await page
			.locator("#work-pnlwise")
			.evaluate((element) => element === document.activeElement),
	);
	assert.deepEqual(errors, []);
	console.log(
		"Worker RU mobile Hub: 4 layer taps, disclosure, stable composition, Escape/focus, Pnlwise navigation passed.",
	);
} finally {
	await browser.close();
}

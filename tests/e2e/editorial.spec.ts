import { expect, test } from "@playwright/test";

test("editorial routes use only audited project screens and working contact links", async ({
	page,
}, info) => {
	test.skip(info.project.name !== "desktop");
	test.setTimeout(120_000);
	for (const locale of ["en", "ru"]) {
		for (const width of [320, 390, 768, 1440]) {
			await page.setViewportSize({ width, height: 900 });
			await page.goto(`/${locale}/projects`);
			await expect(page.locator(".project-preview-image img")).toHaveCount(3);
			for (const img of await page
				.locator(".project-preview-image img")
				.all()) {
				await img.scrollIntoViewIfNeeded();
				await expect
					.poll(() =>
						img.evaluate(
							(node: HTMLImageElement) =>
								node.complete && node.naturalWidth > 0,
						),
					)
					.toBe(true);
			}
			for (const [slug, count] of [
				["pnlwise", 2],
				["healthy", 0],
				["portfolio", 2],
			] as const) {
				await page.goto(`/${locale}/projects/${slug}`);
				await expect(page.locator(".case-media img")).toHaveCount(1);
				await expect(page.locator(".variant-grid img")).toHaveCount(count);
				await expect(
					page.locator(".case-end a[href$='/contact']"),
				).toBeVisible();
				for (const img of await page.locator(".variant-grid img").all()) {
					await img.scrollIntoViewIfNeeded();
					await expect
						.poll(() =>
							img.evaluate(
								(node: HTMLImageElement) =>
									node.complete && node.naturalWidth > 0,
							),
						)
						.toBe(true);
				}
				expect(
					await page.evaluate(
						() => document.documentElement.scrollWidth <= innerWidth,
					),
				).toBe(true);
			}
			await page.goto(`/${locale}/lab`);
			await expect(page.locator(".lab-research-question")).toHaveCount(4);
			await page.goto(`/${locale}/contact`);
			await expect(page.locator(".contact-list-link")).toHaveCount(4);
			expect(
				await page.evaluate(
					() => document.documentElement.scrollWidth <= innerWidth,
				),
			).toBe(true);
		}
	}
});

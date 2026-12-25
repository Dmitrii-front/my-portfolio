import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("edit both languages; preview, save, order, feature, publish and rollback", async ({
	page,
}) => {
	const errors: string[] = [];
	page.on("pageerror", (e) => errors.push(e.message));
	await page.goto("/");
	const preview = page.getByRole("region", { name: "Предпросмотр" });
	const editor = page.getByRole("region", { name: "Редактор проекта" });
	await expect(
		editor.getByRole("heading", { name: "Atlas Demo" }),
	).toBeVisible();
	await expect(
		editor.getByRole("button", { name: "Опубликовать в демо" }),
	).toBeDisabled();
	await editor
		.getByLabel("Краткое описание · RU")
		.fill("Изменённое демо-описание");
	await expect(preview.getByText("Изменённое демо-описание")).toBeVisible();
	await editor.getByRole("button", { name: "EN", exact: true }).click();
	await editor.getByLabel("Краткое описание · EN").fill("Updated demo summary");
	await expect(preview.getByText("Updated demo summary")).toBeVisible();
	await page.getByRole("button", { name: "Опустить Atlas Demo" }).click();
	await editor.getByLabel("Показывать в избранных проектах").uncheck();
	await expect(preview.locator("ol li").first()).toContainText("Orbit Demo");
	await preview.getByRole("button", { name: "Публикация v1" }).click();
	await expect(
		preview.getByText("A fictional project for testing the editor."),
	).toBeVisible();
	await expect(preview.locator("ol li").first()).toContainText("Atlas Demo");
	await expect(
		editor.getByRole("button", { name: "Опубликовать в демо" }),
	).toBeDisabled();
	await editor.getByRole("button", { name: "Сохранить черновик" }).click();
	await expect(
		preview.getByText("A fictional project for testing the editor."),
	).toBeVisible();
	await editor.getByRole("button", { name: "Опубликовать в демо" }).click();
	await expect(page.getByRole("dialog")).toContainText("краткое описание");
	await page.getByRole("button", { name: "Подтвердить", exact: true }).click();
	await expect(
		preview.getByRole("button", { name: "Публикация v2" }),
	).toBeVisible();
	await expect(preview.getByText("Updated demo summary")).toBeVisible();
	await expect(preview.locator("ol li").first()).toContainText("Orbit Demo");
	await expect(
		preview.locator("ol li").filter({ hasText: "Atlas Demo" }),
	).not.toContainText("Избранный");
	await page.getByRole("button", { name: "Откат публикации" }).click();
	await page.getByRole("button", { name: "Подтвердить", exact: true }).click();
	await expect(
		preview.getByRole("button", { name: "Публикация v3" }),
	).toBeVisible();
	await expect(
		preview.getByText("A fictional project for testing the editor."),
	).toBeVisible();
	await preview.getByRole("button", { name: "Черновик", exact: true }).click();
	await expect(preview.getByText("Updated demo summary")).toBeVisible();
	await expect(errors).toEqual([]);
});

test("publishing rejects incomplete translations; media variants, keyboard and responsive layout", async ({
	page,
}) => {
	await page.goto("/");
	const editor = page.getByRole("region", { name: "Редактор проекта" });
	const preview = page.getByRole("region", { name: "Предпросмотр" });
	await editor.getByLabel("Краткое описание · RU").fill("");
	await editor.getByRole("button", { name: "Сохранить черновик" }).click();
	await editor.getByRole("button", { name: "Опубликовать в демо" }).click();
	await page.keyboard.press("Escape");
	await expect(page.getByRole("dialog")).not.toBeVisible();
	await editor.getByRole("button", { name: "Опубликовать в демо" }).click();
	await page.getByRole("button", { name: "Подтвердить", exact: true }).click();
	await expect(page.getByRole("alert")).toContainText(
		"Заполни обязательные поля",
	);
	await expect(
		preview.getByRole("button", { name: "Публикация v1" }),
	).toBeVisible();
	await editor.getByRole("button", { name: "Медиа", exact: true }).click();
	await expect(
		editor.getByText("Демонстрационные заглушки", { exact: false }),
	).toBeVisible();
	await page.locator(".project").filter({ hasText: "Orbit Demo" }).click();
	await editor.getByRole("button", { name: "Медиа", exact: true }).click();
	await expect(preview.getByRole("button", { name: "iPhone" })).toBeDisabled();
	await expect(
		page.evaluate(
			() => document.documentElement.scrollWidth <= window.innerWidth,
		),
	).resolves.toBeTruthy();
	const results = await new AxeBuilder({ page }).analyze();
	expect(
		results.violations.map((v) => ({ id: v.id, nodes: v.nodes.length })),
	).toEqual([]);
});

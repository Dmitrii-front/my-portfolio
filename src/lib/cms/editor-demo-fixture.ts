import type { CatalogEntry, CatalogPolicy } from "./project-catalogue";

const pair = (en: string, ru: string) => ({ en, ru });

/** Entirely invented examples. No real project records or screenshots are imported. */
export function editorDemoFixture(): {
	entries: CatalogEntry[];
	policy: CatalogPolicy;
} {
	const names = [
		["atlas-demo", "Atlas Demo", "Product dashboard", "Продуктовый кабинет"],
		[
			"orbit-demo",
			"Orbit Demo",
			"Research concept",
			"Исследовательский концепт",
		],
		["terra-demo", "Terra Demo", "Editorial site", "Редакционный сайт"],
	] as const;
	const entries: CatalogEntry[] = names.map(([slug, title, en, ru], index) => {
		const screen = (
			device: "MacBook" | "iPad" | "iPhone",
			width: number,
			height: number,
		) => ({
			base: `/synthetic/${slug}-${device}`,
			width,
			height,
			alt: pair("Illustrative demo placeholder", "Условная заглушка демо"),
		});
		return {
			id: slug,
			featured: index < 2,
			archived: false,
			project: {
				slug,
				title,
				category: pair(en, ru),
				summary: pair(
					"A fictional project for testing the editor.",
					"Вымышленный проект для проверки редактора.",
				),
				role: pair("Product designer", "Продуктовый дизайнер"),
				status: pair("Demo only", "Только демо"),
				ownership: pair(
					"Illustrative content; no real claims.",
					"Условный контент без реальных утверждений.",
				),
				responsibilities: [
					pair("Prototype the workflow", "Спроектировать сценарий"),
				],
			},
			caseStudy: {
				editorial: "ready-for-review",
				localeReadiness: { en: "ready-for-review", ru: "ready-for-review" },
				problem: [
					pair(
						"Test a change without affecting public content.",
						"Проверить изменение без влияния на опубликованный контент.",
					),
				],
				solution: [
					pair(
						"Create a local editor flow.",
						"Создать локальный сценарий редактора.",
					),
				],
				results: [
					pair(
						"Synthetic example; no business results claimed.",
						"Вымышленный пример, без утверждений о бизнес-результатах.",
					),
				],
				media: {
					device: "MacBook",
					caption: pair(
						"Fictional visual placeholder",
						"Условная визуальная заглушка",
					),
				},
			},
			screens: {
				MacBook: screen("MacBook", 1440, 900),
				...(index === 0
					? {
							iPad: screen("iPad", 834, 1112),
							iPhone: screen("iPhone", 390, 844),
						}
					: {}),
			},
		};
	});
	return {
		entries,
		policy: {
			approvedScreens: Object.fromEntries(
				entries.map((e) => [e.project.slug, e.screens]),
			),
			approvedLinks: [],
			requiredSlugs: [],
		},
	};
}

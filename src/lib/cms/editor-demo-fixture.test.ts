import { describe, expect, it } from "vitest";
import { editorDemoFixture } from "./editor-demo-fixture";
import { InMemoryProjectCatalog } from "./project-catalogue";

describe("isolated editor fixture", () => {
	it("uses entirely fictitious content and never imports the live catalogue", () => {
		const { entries, policy } = editorDemoFixture();
		expect(entries).toHaveLength(3);
		expect(entries.every((e) => e.project.slug.endsWith("-demo"))).toBe(true);
		expect(
			entries
				.flatMap((e) => Object.values(e.screens))
				.every((s) => s?.base.startsWith("/synthetic/")),
		).toBe(true);
		expect(
			new InMemoryProjectCatalog(entries, policy).readPublished().version,
		).toBe(1);
	});
});

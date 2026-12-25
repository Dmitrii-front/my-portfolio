import { describe, expect, it } from "vitest";
import { type Actor, InMemoryProjectCatalog } from "./project-catalogue";
import { projectCatalogSeed } from "./project-seed";

const owner: Actor = { id: "fixture-owner", role: "owner" };
const agent: Actor = { id: "fixture-agent", role: "agent" };
function setup() {
	const { entries, policy } = projectCatalogSeed();
	return new InMemoryProjectCatalog(
		entries,
		policy,
		() => "2026-12-25T00:00:00Z",
	);
}
describe("project CMS domain prototype", () => {
	it("bootstraps the canonical three projects and seven verified screens", () => {
		const catalog = setup();
		const live = catalog.readPublished();
		expect(live.projects.map((e) => e.project.slug)).toEqual([
			"pnlwise",
			"healthy",
			"portfolio",
		]);
		expect(live.projects.flatMap((e) => Object.values(e.screens))).toHaveLength(
			7,
		);
		expect(live.projects.every((e) => e.featured && !("archived" in e))).toBe(
			true,
		);
	});
	it("keeps draft edits, order and unfeatured changes separate until owner publishes", () => {
		const c = setup();
		const draft = c.readDraft(agent);
		draft.entries.reverse();
		draft.entries[0].featured = false;
		draft.entries[0].project.summary = {
			en: "Synthetic draft",
			ru: "Тестовый черновик",
		};
		const saved = c.saveDraft(agent, draft.revision, draft.entries);
		expect(c.readPublished().projects[0].project.slug).toBe("pnlwise");
		expect(() => c.publish(agent, saved.revision, 1)).toThrow("Forbidden");
		expect(c.readPublished().version).toBe(1);
		const live = c.publish(owner, saved.revision, 1);
		expect(live.projects[0].project.summary.en).toBe("Synthetic draft");
		expect(live.projects[0].featured).toBe(false);
		expect(c.readAudit(owner).map((e) => e.outcome)).toEqual([
			"ok",
			"denied",
			"ok",
		]);
	});
	it("rejects missing translations and leaves last good published snapshot intact", () => {
		const c = setup();
		const before = c.readPublished();
		const draft = c.readDraft(owner);
		draft.entries[0].project.summary.ru = "";
		const saved = c.saveDraft(owner, draft.revision, draft.entries);
		expect(() => c.publish(owner, saved.revision, 1)).toThrow(
			"Missing project translation",
		);
		expect(c.readPublished()).toEqual(before);
		expect(c.readAudit(owner).at(-1)?.outcome).toBe("invalid");
	});
	it("prevents stale writes, publishes and rollbacks", () => {
		const c = setup();
		const draft = c.readDraft(owner);
		const saved = c.saveDraft(owner, draft.revision, draft.entries);
		expect(() => c.saveDraft(owner, draft.revision, draft.entries)).toThrow(
			"Draft changed",
		);
		expect(() => c.publish(owner, draft.revision, 1)).toThrow(
			"Draft or published version changed",
		);
		const live = c.publish(owner, saved.revision, 1);
		expect(() => c.rollback(owner, 1, 1)).toThrow("Published version changed");
		expect(live.version).toBe(2);
	});
	it("creates an immutable new version on rollback, without losing the draft", () => {
		const c = setup();
		const initial = c.readPublished();
		const d = c.readDraft(owner);
		d.entries[0].project.title = "Synthetic changed title";
		const saved = c.saveDraft(owner, d.revision, d.entries);
		const live = c.publish(owner, saved.revision, 1);
		expect(() => c.rollback(agent, 1, live.version)).toThrow("Forbidden");
		const back = c.rollback(owner, 1, live.version);
		expect(back.version).toBe(3);
		expect(back.projects).toEqual(initial.projects);
		expect(c.readDraft(owner).entries[0].project.title).toBe(
			"Synthetic changed title",
		);
		expect(c.rollback(owner, 2, 3).projects[0].project.title).toBe(
			"Synthetic changed title",
		);
	});
	it("copies incoming and outgoing state, not mutable references", () => {
		const c = setup();
		const d = c.readDraft(owner);
		const initial = c.readPublished();
		const saved = c.saveDraft(owner, d.revision, d.entries);
		d.entries[0].project.title = "tampered";
		saved.entries[0].project.title = "tampered";
		initial.projects[0].project.title = "tampered";
		expect(c.readDraft(owner).entries[0].project.title).toBe("Pnlwise");
		expect(c.readPublished().projects[0].project.title).toBe("Pnlwise");
	});
	it("rejects duplicate slugs, slug changes, physical deletion and agent archive", () => {
		const c = setup();
		const d = c.readDraft(agent);
		const entry = structuredClone(d.entries[0]);
		entry.id = "new-id";
		expect(() => c.saveDraft(agent, d.revision, [...d.entries, entry])).toThrow(
			"duplicate",
		);
		expect(() => c.saveDraft(agent, d.revision, d.entries.slice(1))).toThrow(
			"Archive",
		);
		d.entries[0].project.slug = "other";
		expect(() => c.saveDraft(agent, d.revision, d.entries)).toThrow(
			"Stable slug",
		);
		d.entries[0].project.slug = "pnlwise";
		d.entries[0].archived = true;
		expect(() => c.saveDraft(agent, d.revision, d.entries)).toThrow(
			"Only owner",
		);
		const saved = c.saveDraft(owner, d.revision, d.entries);
		expect(() => c.publish(owner, saved.revision, 1)).toThrow(
			"Referenced project",
		);
	});
	it("lets agents propose new projects but not publish without approved media", () => {
		const c = setup();
		const d = c.readDraft(agent);
		const entry = structuredClone(d.entries[0]);
		entry.id = "synthetic";
		entry.project.slug = "synthetic";
		entry.project.title = "Synthetic project";
		const saved = c.saveDraft(agent, d.revision, [...d.entries, entry]);
		expect(c.readPublished().projects).toHaveLength(3);
		expect(() => c.publish(owner, saved.revision, 1)).toThrow(
			"Unapproved screen",
		);
	});
	it("rejects invented devices, altered assets, unapproved links and missing bilingual alt", () => {
		const c = setup();
		const d = c.readDraft(owner);
		const mac = d.entries[1].screens.MacBook;
		if (!mac) throw new Error("fixture");
		d.entries[1].screens.iPhone = mac;
		let saved = c.saveDraft(owner, d.revision, d.entries);
		expect(() => c.publish(owner, saved.revision, 1)).toThrow(
			"Unapproved screen",
		);
		delete d.entries[1].screens.iPhone;
		d.entries[0].caseStudy.links = [
			{ href: "https://example.com", label: { en: "Link", ru: "Ссылка" } },
		];
		saved = c.saveDraft(owner, saved.revision, d.entries);
		expect(() => c.publish(owner, saved.revision, 1)).toThrow(
			"Unapproved case link",
		);
		delete d.entries[0].caseStudy.links;
		mac.alt.ru = "";
		saved = c.saveDraft(owner, saved.revision, d.entries);
		expect(() => c.publish(owner, saved.revision, 1)).toThrow(
			"Unapproved screen",
		);
	});
	it("rejects unknown nested fields instead of leaking draft metadata", () => {
		const c = setup();
		const d = c.readDraft(owner);
		Object.assign(d.entries[0].project, { internalNote: "Private draft only" });
		const saved = c.saveDraft(owner, d.revision, d.entries);
		expect(() => c.publish(owner, saved.revision, 1)).toThrow(
			"Unknown public content field",
		);
		expect(JSON.stringify(c.readPublished())).not.toContain(
			"Private draft only",
		);
	});
	it("blocks unknown roles, audit reads by agent and logs no draft text", () => {
		const c = setup();
		const d = c.readDraft(owner);
		d.entries[0].project.title = "Private draft body";
		const unknown = { id: "anonymous", role: "visitor" } as unknown as Actor;
		expect(() => c.saveDraft(unknown, d.revision, d.entries)).toThrow(
			"Forbidden",
		);
		c.saveDraft(agent, d.revision, d.entries);
		expect(() => c.readAudit(agent)).toThrow("Forbidden");
		expect(JSON.stringify(c.readAudit(owner))).not.toContain(
			"Private draft body",
		);
	});
});

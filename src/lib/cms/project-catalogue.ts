// Provider-independent, server-side domain prototype. No HTTP route or auth
// implementation: actors must be supplied by a trusted server adapter.
import type { LocalizedText } from "../content";
import type { ShowcaseDevice } from "../home-content";
import type { CaseStudy } from "../project-case-studies";
import type { Screen } from "../project-screens";
import type { Project } from "../projects";

export type CatalogProject = Omit<Project, "slug"> & { slug: string };
export type CatalogEntry = {
	id: string;
	project: CatalogProject;
	caseStudy: CaseStudy;
	screens: Partial<Record<ShowcaseDevice, Screen>>;
	featured: boolean;
	archived: boolean;
};
export type Actor = { id: string; role: "owner" | "agent" };
type Operation = "save" | "publish" | "rollback";
export type AuditEntry = {
	actorId: string;
	action: Operation;
	outcome: "ok" | "denied" | "conflict" | "invalid";
	revision: number;
	version: number;
	at: string;
};
export type PublishedCatalog = {
	version: number;
	projects: Array<Omit<CatalogEntry, "archived">>;
};
type Draft = { revision: number; entries: CatalogEntry[] };
export type CatalogPolicy = {
	// Managed separately by the trusted media/link review boundary, never by a draft.
	approvedScreens: Record<string, Partial<Record<ShowcaseDevice, Screen>>>;
	approvedLinks: string[];
	requiredSlugs: string[];
};
export class CatalogError extends Error {
	constructor(
		public code: "denied" | "conflict" | "invalid",
		message: string,
	) {
		super(message);
	}
}
const devices = ["MacBook", "iPad", "iPhone"] as const;
const text = (value: unknown): value is string =>
	typeof value === "string" && value.trim().length > 0 && value.length <= 8000;
function onlyKeys(value: unknown, allowed: readonly string[]) {
	return Boolean(
		value &&
			typeof value === "object" &&
			!Array.isArray(value) &&
			Object.keys(value).every((key) => allowed.includes(key)),
	);
}
const localized = (value: LocalizedText) =>
	Boolean(onlyKeys(value, ["en", "ru"]) && text(value.en) && text(value.ru));
const localizedList = (value: LocalizedText[] | undefined, required = false) =>
	Array.isArray(value)
		? value.length <= 100 &&
			(!required || value.length > 0) &&
			value.every(localized)
		: !required && value === undefined;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const periodPattern = /^\d{4}(?:-(?:0[1-9]|1[0-2]))?$/;
function invalid(message: string): never {
	throw new CatalogError("invalid", message);
}
function sameScreen(value: Screen, approved: Screen) {
	return (
		onlyKeys(value, ["base", "width", "height", "widths", "alt"]) &&
		value.base === approved.base &&
		value.width === approved.width &&
		value.height === approved.height &&
		JSON.stringify(value.widths ?? []) ===
			JSON.stringify(approved.widths ?? []) &&
		localized(value.alt)
	);
}
function validateDraft(entries: CatalogEntry[], previous: CatalogEntry[]) {
	if (!Array.isArray(entries) || entries.length > 100)
		invalid("Catalogue size");
	const ids = new Set<string>();
	const slugs = new Set<string>();
	for (const entry of entries) {
		if (!entry?.project || !entry.caseStudy || !entry.screens)
			invalid("Incomplete entry");
		const { id, project, archived, featured } = entry;
		if (
			!text(id) ||
			!text(project.slug) ||
			!slugPattern.test(project.slug) ||
			project.slug.length > 80 ||
			ids.has(id) ||
			slugs.has(project.slug) ||
			typeof archived !== "boolean" ||
			typeof featured !== "boolean"
		)
			invalid("Invalid or duplicate ID or slug");
		const old = previous.find((p) => p.id === id);
		if (old && old.project.slug !== project.slug)
			invalid("Stable slug cannot change");
		ids.add(id);
		slugs.add(project.slug);
	}
	if (previous.some((entry) => !ids.has(entry.id)))
		invalid("Archive instead of removing records");
}
function validatePublish(entries: CatalogEntry[], policy: CatalogPolicy) {
	const live = entries.filter((entry) => !entry.archived);
	if (!live.length || !live.some((entry) => entry.featured))
		invalid("No featured project");
	for (const slug of policy.requiredSlugs)
		if (!live.some((entry) => entry.project.slug === slug))
			invalid("Referenced project cannot be archived");
	for (const entry of live) {
		const { project: p, caseStudy: c, screens } = entry;
		if (
			!onlyKeys(entry, [
				"id",
				"project",
				"caseStudy",
				"screens",
				"featured",
				"archived",
			]) ||
			!onlyKeys(p, [
				"slug",
				"title",
				"category",
				"summary",
				"role",
				"period",
				"status",
				"ownership",
				"teamSize",
				"responsibilities",
			]) ||
			!onlyKeys(c, [
				"editorial",
				"localeReadiness",
				"problem",
				"solution",
				"process",
				"architecture",
				"challenges",
				"results",
				"technologies",
				"media",
				"links",
			]) ||
			!onlyKeys(c.localeReadiness, ["en", "ru"]) ||
			!onlyKeys(c.media, ["device", "caption"]) ||
			(p.period !== undefined && !onlyKeys(p.period, ["start", "end"]))
		)
			invalid("Unknown public content field");
		if (
			!text(p.title) ||
			![p.category, p.summary, p.role, p.status, p.ownership].every(
				localized,
			) ||
			!localizedList(p.responsibilities, true)
		)
			invalid("Missing project translation");
		if (
			p.period &&
			(!periodPattern.test(p.period.start) ||
				(p.period.end !== null &&
					(!periodPattern.test(p.period.end) || p.period.end < p.period.start)))
		)
			invalid("Invalid project period");
		if (
			p.teamSize !== undefined &&
			(!Number.isSafeInteger(p.teamSize) || p.teamSize < 1)
		)
			invalid("Invalid team size");
		if (
			!localizedList(c.problem, true) ||
			!localizedList(c.results, true) ||
			![c.solution, c.process, c.architecture, c.challenges].every((list) =>
				localizedList(list),
			) ||
			(c.technologies !== undefined &&
				(!Array.isArray(c.technologies) || !c.technologies.every(text)))
		)
			invalid("Missing case translation");
		if (
			c.editorial !== "ready-for-review" ||
			c.localeReadiness?.en !== "ready-for-review" ||
			c.localeReadiness?.ru !== "ready-for-review"
		)
			invalid("Case not ready for review");
		if (
			c.links !== undefined &&
			(!Array.isArray(c.links) ||
				c.links.some(
					(link) =>
						!onlyKeys(link, ["label", "href"]) ||
						!localized(link.label) ||
						!policy.approvedLinks.includes(link.href),
				))
		)
			invalid("Unapproved case link");
		for (const key of Object.keys(screens)) {
			const device = devices.find((d) => d === key);
			if (!device) invalid("Unknown device");
			const approved = Object.hasOwn(policy.approvedScreens, p.slug)
				? policy.approvedScreens[p.slug][device]
				: undefined;
			const value = screens[device];
			if (!approved || !value || !sameScreen(value, approved))
				invalid("Unapproved screen or missing alt");
		}
		if (
			c.media?.device !== "MacBook" ||
			!screens.MacBook ||
			!localized(c.media.caption)
		)
			invalid("Missing reviewed case media");
	}
}
function projection(
	entries: CatalogEntry[],
	version: number,
): PublishedCatalog {
	// Explicit projection: no draft state, audit actor, or private metadata.
	return {
		version,
		projects: entries
			.filter((e) => !e.archived)
			.map(({ id, project, caseStudy, screens, featured }) => ({
				id,
				project,
				caseStudy,
				screens,
				featured,
			})),
	};
}
export class InMemoryProjectCatalog {
	#draft: Draft;
	#active = 1;
	#versions = new Map<number, PublishedCatalog>();
	#audit: AuditEntry[] = [];
	#policy: CatalogPolicy;
	constructor(
		seed: CatalogEntry[],
		policy: CatalogPolicy,
		private now = () => new Date().toISOString(),
	) {
		this.#policy = structuredClone(policy);
		validateDraft(seed, []);
		validatePublish(seed, this.#policy);
		this.#draft = { revision: 1, entries: structuredClone(seed) };
		this.#versions.set(1, structuredClone(projection(seed, 1)));
	}
	readPublished() {
		const snapshot = this.#versions.get(this.#active);
		if (!snapshot) throw new Error("Missing published snapshot");
		return structuredClone(snapshot);
	}
	readDraft(actor: Actor) {
		this.#authorize(actor, "save");
		return structuredClone(this.#draft);
	}
	readAudit(actor: Actor) {
		this.#authorize(actor, "publish");
		return structuredClone(this.#audit);
	}
	#authorize(actor: Actor, action: Operation) {
		if (
			!actor ||
			!text(actor.id) ||
			(actor.role !== "owner" && !(actor.role === "agent" && action === "save"))
		)
			throw new CatalogError("denied", "Forbidden");
	}
	#mutate<T>(actor: Actor, action: Operation, operation: () => T): T {
		let outcome: AuditEntry["outcome"] = "invalid";
		try {
			this.#authorize(actor, action);
			const result = operation();
			outcome = "ok";
			return result;
		} catch (error) {
			if (error instanceof CatalogError) outcome = error.code;
			throw error;
		} finally {
			this.#audit.push({
				actorId: text(actor?.id) ? actor.id : "unknown",
				action,
				outcome,
				revision: this.#draft.revision,
				version: this.#active,
				at: this.now(),
			});
		}
	}
	saveDraft(actor: Actor, expectedRevision: number, entries: CatalogEntry[]) {
		return this.#mutate(actor, "save", () => {
			if (expectedRevision !== this.#draft.revision)
				throw new CatalogError("conflict", "Draft changed");
			validateDraft(entries, this.#draft.entries);
			if (
				actor.role === "agent" &&
				entries.some(
					(entry) =>
						entry.archived !==
						(this.#draft.entries.find((old) => old.id === entry.id)?.archived ??
							false),
				)
			)
				throw new CatalogError("denied", "Only owner may archive");
			this.#draft = {
				revision: expectedRevision + 1,
				entries: structuredClone(entries),
			};
			return this.readDraft(actor);
		});
	}
	publish(actor: Actor, expectedRevision: number, expectedVersion: number) {
		return this.#mutate(actor, "publish", () => {
			if (
				expectedRevision !== this.#draft.revision ||
				expectedVersion !== this.#active
			)
				throw new CatalogError(
					"conflict",
					"Draft or published version changed",
				);
			validatePublish(this.#draft.entries, this.#policy);
			const version = this.#versions.size + 1;
			this.#versions.set(
				version,
				structuredClone(projection(this.#draft.entries, version)),
			);
			this.#active = version;
			return this.readPublished();
		});
	}
	rollback(actor: Actor, targetVersion: number, expectedVersion: number) {
		return this.#mutate(actor, "rollback", () => {
			if (expectedVersion !== this.#active)
				throw new CatalogError("conflict", "Published version changed");
			const target = this.#versions.get(targetVersion);
			if (!target) invalid("Unknown snapshot");
			// Create a new immutable release, avoiding stale-version ABA on rollback.
			const version = this.#versions.size + 1;
			this.#versions.set(version, { ...structuredClone(target), version });
			this.#active = version;
			return this.readPublished();
		});
	}
}

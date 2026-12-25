import { experience } from "../experience";
import { devices } from "../home-content";
import { profile } from "../profile";
import { caseStudies } from "../project-case-studies";
import { projectScreen } from "../project-screens";
import { projects } from "../projects";
import type { CatalogEntry, CatalogPolicy } from "./project-catalogue";

// A deterministic bootstrap adapter over existing canonical files. No new facts
// or independently edited public copy. This prototype is not connected to routes.
export function projectCatalogSeed() {
	const entries: CatalogEntry[] = projects.map((project) => ({
		id: project.slug,
		project,
		caseStudy: caseStudies[project.slug],
		screens: Object.fromEntries(
			devices.flatMap((device) => {
				const screen = projectScreen(project.slug, device);
				return screen ? [[device, screen]] : [];
			}),
		),
		featured: true,
		archived: false,
	}));
	const policy: CatalogPolicy = {
		approvedScreens: Object.fromEntries(
			entries.map((entry) => [entry.project.slug, entry.screens]),
		),
		approvedLinks: entries.flatMap((entry) =>
			(entry.caseStudy.links ?? []).map((link) => link.href),
		),
		requiredSlugs: [
			...new Set([
				...experience.flatMap((entry) =>
					entry.projectSlug ? [entry.projectSlug] : [],
				),
				...profile.capabilities.flatMap((capability) => capability.projects),
			]),
		],
	};
	return structuredClone({ entries, policy });
}

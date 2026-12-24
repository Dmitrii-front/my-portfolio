import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { formatPeriod } from "@/lib/content";
import { localizedPath } from "@/lib/i18n";
import { projects } from "@/lib/projects";
import type { SiteLocale } from "@/lib/site-config";
import { ProjectPreview } from "./project-image";

export function ProjectList({
	locale,
	headingLevel = 3,
}: {
	locale: SiteLocale;
	headingLevel?: 2 | 3;
}) {
	const Title = headingLevel === 2 ? "h2" : "h3";
	return (
		<ol className="project-list project-list-visual">
			{projects.map((project, index) => (
				<li key={project.slug} className="project-visual-item">
					<Link
						href={localizedPath(locale, `/projects/${project.slug}`)}
						className="project-link project-link-visual"
					>
						<span className="project-number" aria-hidden="true">
							0{index + 1}
						</span>
						<div className="project-preview-image">
							<ProjectPreview
								slug={project.slug}
								locale={locale}
								sizes="(min-width: 900px) 50vw, 100vw"
							/>
						</div>
						<div className="project-info">
							<p className="eyebrow">{project.category[locale]}</p>
							<Title className="project-title">{project.title}</Title>
							<p className="project-description">{project.summary[locale]}</p>
							<p className="project-role">
								{project.role[locale]}
								{project.period && (
									<> · {formatPeriod(project.period, locale)}</>
								)}
							</p>
							<p className="project-status">{project.status[locale]}</p>
							<span className="project-case-link">
								{locale === "ru" ? "Смотреть кейс" : "View case study"}{" "}
								<Arrow diagonal />
							</span>
						</div>
					</Link>
				</li>
			))}
		</ol>
	);
}

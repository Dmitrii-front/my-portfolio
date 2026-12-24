import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectImage } from "@/components/projects/project-image";
import { Arrow } from "@/components/ui/arrow";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { contentLabels, formatPeriod } from "@/lib/content";
import { getDictionary } from "@/lib/dictionaries";
import { localizedPath } from "@/lib/i18n";
import { readLocale } from "@/lib/locale-params";
import { pageMetadata } from "@/lib/metadata";
import { caseStudies } from "@/lib/project-case-studies";
import { availableProjectDevices, projectScreen } from "@/lib/project-screens";
import { getProject, projects } from "@/lib/projects";

type ProjectParams = { params: Promise<{ locale: string; slug: string }> };
export function generateStaticParams() {
	return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectParams) {
	const locale = await readLocale(params);
	const { slug } = await params;
	const project = getProject(slug);
	if (!project) notFound();
	return pageMetadata(
		locale,
		`/projects/${slug}`,
		project.title,
		project.summary[locale],
	);
}

export default async function CaseStudyPage({ params }: ProjectParams) {
	const locale = await readLocale(params);
	const { slug } = await params;
	const project = getProject(slug);
	if (!project) notFound();
	const dictionary = getDictionary(locale);
	const labels = contentLabels[locale];
	const study = caseStudies[project.slug];
	const screen = projectScreen(project.slug, study.media.device);
	const variants = availableProjectDevices(project.slug).filter(
		(device) => device !== study.media.device,
	);
	const sections = ["problem", "solution", "architecture", "results"] as const;
	const nextProject =
		projects[
			(projects.findIndex((item) => item.slug === project.slug) + 1) %
				projects.length
		];
	return (
		<Container className="inner-page case-editorial">
			<Link
				className="text-link back-link"
				href={localizedPath(locale, "/projects")}
			>
				← {dictionary.ui.back}
			</Link>
			<PageHeading
				eyebrow={project.category[locale]}
				title={project.title}
				description={project.summary[locale]}
			/>
			<div className="case-lead">
				{screen && (
					<figure className="case-media">
						<ProjectImage
							screen={screen}
							locale={locale}
							sizes="(min-width: 1000px) 62vw, 100vw"
							eager
						/>
						<figcaption>{study.media.caption[locale]}</figcaption>
					</figure>
				)}
				<div className="case-overview">
					<section>
						<h2>{labels.role}</h2>
						<p className="case-role">{project.role[locale]}</p>
						{project.period && <p>{formatPeriod(project.period, locale)}</p>}
						{project.teamSize && (
							<p>
								{labels.team}: {project.teamSize}
								{project.teamSize > 1 && ` ${labels.people}`}
							</p>
						)}
						<p>{project.ownership[locale]}</p>
					</section>
					<section>
						<h2>{labels.status}</h2>
						<p>{project.status[locale]}</p>
					</section>
				</div>
			</div>
			<div className="case-sections case-narrative">
				<section className="editorial-row">
					<h2>{locale === "ru" ? "Мой вклад" : "My contribution"}</h2>
					<div>
						{project.responsibilities.map((text) => (
							<p key={text.en}>{text[locale]}</p>
						))}
					</div>
				</section>
				{sections.map((key) =>
					study[key]?.length ? (
						<section className="editorial-row" key={key}>
							<h2>{labels[key]}</h2>
							<div>
								{study[key]?.map((text) => (
									<p key={text.en}>{text[locale]}</p>
								))}
							</div>
						</section>
					) : null,
				)}
				{study.technologies?.length && (
					<section className="editorial-row">
						<h2>{labels.technologies}</h2>
						<ul className="technology-list">
							{study.technologies.map((technology) => (
								<li key={technology}>{technology}</li>
							))}
						</ul>
					</section>
				)}
			</div>
			{variants.length > 0 && (
				<section className="case-variants">
					<h2>
						{locale === "ru" ? "На разных устройствах" : "Across devices"}
					</h2>
					<div className="variant-grid">
						{variants.map((device) => {
							const view = projectScreen(project.slug, device);
							return (
								view && (
									<figure key={device} data-case-device={device}>
										<div className="variant-image">
											<ProjectImage
												screen={view}
												locale={locale}
												sizes={
													device === "iPhone"
														? "(min-width: 768px) 240px, 70vw"
														: "(min-width: 768px) 56vw, 100vw"
												}
											/>
										</div>
										<figcaption>
											{device} ·{" "}
											{locale === "ru"
												? "Реальный интерфейс"
												: "Actual interface"}
										</figcaption>
									</figure>
								)
							);
						})}
					</div>
				</section>
			)}
			<div className="case-end">
				{study.links?.map((link) => (
					<a key={link.href} className="text-link" href={link.href}>
						{link.label[locale]} <Arrow diagonal />
					</a>
				))}
				<Link
					className="button button-primary"
					href={localizedPath(locale, "/contact")}
				>
					{labels.contact} <Arrow diagonal />
				</Link>
				<Link
					className="text-link next-case"
					href={localizedPath(locale, `/projects/${nextProject.slug}`)}
				>
					{locale === "ru" ? "Следующий проект" : "Next project"}:{" "}
					{nextProject.title} <Arrow />
				</Link>
			</div>
		</Container>
	);
}

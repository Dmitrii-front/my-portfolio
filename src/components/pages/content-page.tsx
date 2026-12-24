import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { ContactIcon } from "@/components/ui/contact-icon";
import { LabGlyph } from "@/components/ui/lab-glyph";
import { contentLabels, formatPeriod } from "@/lib/content";
import { getDictionary } from "@/lib/dictionaries";
import { experience, experienceRecord } from "@/lib/experience";
import { labExperiments } from "@/lib/home-content";
import { localizedPath } from "@/lib/i18n";
import { profile } from "@/lib/profile";
import { getProject } from "@/lib/projects";
import { publicContacts, type SiteLocale } from "@/lib/site-config";

export type ContentPageName = "lab" | "about" | "experience" | "contact";

export function ContentPage({
	locale,
	page,
}: {
	locale: SiteLocale;
	page: ContentPageName;
}) {
	const dictionary = getDictionary(locale);
	const labels = contentLabels[locale];
	return (
		<Container
			className={`inner-page content-editorial content-editorial-${page}`}
		>
			<PageHeading {...dictionary.pages[page]} />
			{page === "about" && (
				<div className="case-sections editorial-list">
					<section>
						<h2>{dictionary.content.approach}</h2>
						<p>{profile.approach[locale]}</p>
					</section>
					<section>
						<h2>{labels.capabilities}</h2>
						{profile.capabilities.map((capability) => (
							<div className="capability-row" key={capability.text.en}>
								<p>{capability.text[locale]}</p>
								<div className="flex flex-wrap gap-6">
									{capability.projects.map((slug) => (
										<Link
											className="text-link"
											key={slug}
											href={localizedPath(locale, `/projects/${slug}`)}
										>
											{getProject(slug)?.title}
											<Arrow diagonal />
										</Link>
									))}
								</div>
							</div>
						))}
					</section>
					<section>
						<h2>{labels.background}</h2>
						<p>{profile.background[locale]}</p>
					</section>
					<section>
						<h2>{labels.education}</h2>
						{profile.education.map((item) => (
							<p key={item.id}>
								{item.institution && `${item.institution} — `}
								{item.subject[locale]} · {formatPeriod(item.period, locale)}
							</p>
						))}
					</section>
					<Link
						className="text-link"
						href={localizedPath(locale, "/experience")}
					>
						{labels.experience}
						<Arrow diagonal />
					</Link>
				</div>
			)}
			{page === "experience" && (
				<div className="case-sections experience-timeline">
					{experience.map((entry) => {
						const record = experienceRecord(entry);
						return (
							<section
								key={record.id}
								data-experience={record.id}
								className="experience-event"
							>
								<time
									className="experience-date"
									dateTime={record.period.start}
								>
									{formatPeriod(record.period, locale)}
								</time>
								<div className="experience-body">
									<h2>
										{record.organization[locale]}
										{!record.projectSlug &&
											record.context &&
											` — ${record.context[locale]}`}
									</h2>
									{record.role[locale] !== record.organization[locale] && (
										<p>{record.role[locale]}</p>
									)}

									{record.responsibilities.map((text) => (
										<p key={text.en}>{text[locale]}</p>
									))}
									{record.projectSlug && (
										<Link
											className="text-link"
											href={localizedPath(
												locale,
												`/projects/${record.projectSlug}`,
											)}
										>
											{dictionary.home.caseStudy}
											<Arrow diagonal />
										</Link>
									)}
								</div>
							</section>
						);
					})}
				</div>
			)}
			{page === "lab" && (
				<div className="lab-editorial-grid">
					{labExperiments.map((item) => (
						<section key={item.id} className="lab-editorial-item">
							<div className="lab-editorial-mark">
								<LabGlyph concept={item.id} />
								<span>{labels.concept}</span>
							</div>
							<h2>{item.title[locale]}</h2>
							<p>{item.description[locale]}</p>
							<div className="lab-research-question">
								<span>
									{locale === "ru" ? "Что исследую" : "Research question"}
								</span>
								<p>{item.question[locale]}</p>
							</div>
						</section>
					))}
				</div>
			)}
			{page === "contact" && (
				<section className="contact-editorial">
					<div>
						<h2>{locale === "ru" ? "Связаться со мной" : "Get in touch"}</h2>
						<p>{dictionary.content.contactPending}</p>
					</div>
					<div className="contact-list">
						{publicContacts.map((channel) => (
							<a
								key={channel.name}
								className="contact-list-link"
								href={channel.href}
							>
								<span className="contact-list-icon">
									<ContactIcon name={channel.name} />
								</span>
								<span>{channel.name}</span>
								<Arrow diagonal />
							</a>
						))}
					</div>
				</section>
			)}
		</Container>
	);
}

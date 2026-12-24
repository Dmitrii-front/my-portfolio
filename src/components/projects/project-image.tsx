import {
	projectScreen,
	screenWidths,
	type Screen,
} from "@/lib/project-screens";
import type { ProjectSlug } from "@/lib/projects";
import type { ShowcaseDevice } from "@/lib/home-content";
import type { SiteLocale } from "@/lib/site-config";

export function ProjectImage({
	screen,
	locale,
	sizes,
	eager = false,
}: {
	screen: Screen;
	locale: SiteLocale;
	sizes: string;
	eager?: boolean;
}) {
	const widths = screenWidths(screen);
	const sourceWidth = widths.find((width) => width >= 640) ?? widths[0];
	return (
		// biome-ignore lint/performance/noImgElement: verified static WebP srcset requires no image service.
		<img
			src={`${screen.base}-${sourceWidth}.webp`}
			srcSet={widths
				.map((width) => `${screen.base}-${width}.webp ${width}w`)
				.join(", ")}
			sizes={sizes}
			width={screen.width}
			height={screen.height}
			alt={screen.alt[locale]}
			loading={eager ? "eager" : "lazy"}
			decoding="async"
		/>
	);
}

export function ProjectPreview({
	slug,
	locale,
	device = "MacBook",
	sizes,
}: {
	slug: ProjectSlug;
	locale: SiteLocale;
	device?: ShowcaseDevice;
	sizes: string;
}) {
	const screen = projectScreen(slug, device);
	return screen ? (
		<ProjectImage screen={screen} locale={locale} sizes={sizes} />
	) : null;
}

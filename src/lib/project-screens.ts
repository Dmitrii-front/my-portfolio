import { devices, type ShowcaseDevice } from "./home-content";
import type { projects } from "./projects";
import type { SiteLocale } from "./site-config";

type ProjectSlug = (typeof projects)[number]["slug"];
export type Screen = {
	base: string;
	width: number;
	height: number;
	widths?: readonly number[];
	alt: Record<SiteLocale, string>;
};

// Only audited device variants. Absence is deliberate, never a desktop fallback.
const screens: Record<ProjectSlug, Partial<Record<ShowcaseDevice, Screen>>> = {
	pnlwise: {
		MacBook: {
			base: "/projects/pnlwise-desktop",
			width: 3454,
			height: 1990,
			alt: {
				en: "Pnlwise home with bank statement upload and an explicitly labelled sample P&L report",
				ru: "Главная Pnlwise: загрузка выписок и отчёт P&L с явной пометкой Sample report",
			},
		},
		iPad: {
			base: "/projects/pnlwise-tablet",
			width: 1536,
			height: 1152,
			widths: [640, 1280],
			alt: {
				en: "Actual Pnlwise public home, tablet layout",
				ru: "Реальная главная Pnlwise, планшетная версия",
			},
		},
		iPhone: {
			base: "/projects/pnlwise-mobile",
			width: 780,
			height: 1688,
			widths: [390, 640, 780],
			alt: {
				en: "Actual Pnlwise public home, mobile layout",
				ru: "Реальная главная Pnlwise, мобильная версия",
			},
		},
	},
	healthy: {
		MacBook: {
			base: "/projects/healthy-desktop",
			width: 3454,
			height: 1990,
			alt: {
				en: "Healthy public home with doctor search and booking introduction",
				ru: "Публичная главная Healthy: поиск врача и введение в запись на приём",
			},
		},
	},
	portfolio: {
		MacBook: {
			base: "/projects/portfolio-desktop",
			width: 1920,
			height: 1106,
			alt: {
				en: "Portfolio 2026 real desktop Home: product headline and Product Hub",
				ru: "Настоящая главная Portfolio 2026 на desktop: заголовок и Product Hub",
			},
		},
		iPad: {
			base: "/projects/portfolio-tablet",
			width: 1536,
			height: 1152,
			widths: [640, 1280],
			alt: {
				en: "Actual Portfolio 2026 home, tablet layout",
				ru: "Реальная главная Portfolio 2026, планшетная версия",
			},
		},
		iPhone: {
			base: "/projects/portfolio-mobile",
			width: 780,
			height: 1688,
			widths: [390, 640, 780],
			alt: {
				en: "Actual Portfolio 2026 home, mobile layout",
				ru: "Реальная главная Portfolio 2026, мобильная версия",
			},
		},
	},
};

export function projectScreen(slug: ProjectSlug, device: ShowcaseDevice) {
	return screens[slug][device];
}

export function availableProjectDevices(slug: ProjectSlug) {
	return devices.filter((device) => Boolean(screens[slug][device]));
}

export function resolveProjectDevice(
	slug: ProjectSlug,
	preferred: ShowcaseDevice,
) {
	const available = availableProjectDevices(slug);
	return available.includes(preferred) ? preferred : (available[0] ?? null);
}

export function screenWidths(screen: Screen): readonly number[] {
	return screen.widths ?? [640, 1280, 1920];
}
export function screenWidthFor(
	widths: readonly number[],
	target: number,
): number {
	return widths.find((width) => width >= target) ?? widths[widths.length - 1];
}

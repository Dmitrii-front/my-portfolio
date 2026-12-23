import type { SiteLocale } from "./site-config";
export const projectSelectionEvent = "portfolio:select-project";

// Ordered temporary concepts, not shipped features. Replace with CMS records later.
export const labExperiments = [
	{
		id: "payments",
		title: {
			en: "Kyrgyzstan Payment Integration",
			ru: "Платёжная интеграция в Кыргызстане",
		},
		maturity: "concept",
		description: {
			en: "Exploring payment flows and local integrations.",
			ru: "Исследование платёжных сценариев и локальных интеграций.",
		},
		question: {
			en: "How can a local payment flow stay understandable when something fails?",
			ru: "Как сделать локальную оплату понятной даже при сбое?",
		},
	},
	{
		id: "agent",
		title: { en: "AI Portfolio Agent", ru: "AI-агент портфолио" },
		maturity: "concept",
		description: {
			en: "Exploring a scoped assistant for portfolio content.",
			ru: "Идея помощника с ограниченными правами для контента портфолио.",
		},
		question: {
			en: "Which content can an agent safely update, and which decisions belong to the owner?",
			ru: "Что агент может обновлять безопасно, а какие решения остаются за владельцем?",
		},
	},
	{
		id: "parser",
		title: { en: "PDF Parser", ru: "Парсер PDF" },
		maturity: "concept",
		description: {
			en: "Exploring structured data extraction from documents.",
			ru: "Исследование извлечения структурированных данных из документов.",
		},
		question: {
			en: "How can uncertain extracted values remain visible and reviewable?",
			ru: "Как оставить неоднозначные извлечённые данные видимыми для проверки?",
		},
	},
	{
		id: "bot",
		title: { en: "Telegram Bot", ru: "Telegram-бот" },
		maturity: "concept",
		description: {
			en: "Exploring useful conversational workflows.",
			ru: "Исследование полезных сценариев в диалоговом интерфейсе.",
		},
		question: {
			en: "Which tasks are genuinely easier in a conversation than a web interface?",
			ru: "Какие задачи действительно проще решить в диалоге, чем через сайт?",
		},
	},
] as const;
export const interactionCopy = {
	en: {
		hub: {
			idea: "Start with the problem. Shape an idea worth building.",
			development: "Connect product decisions with thoughtful engineering.",
			ai: "Use AI where it helps people complete real tasks.",
			users: "Design for people, then learn from how they use the product.",
		},
		hubPrompt: "Explore the path from idea to product.",
		featured: "Featured products",
		close: "Close",
		project: "Project",
		device: "Device",
		previous: "Previous project",
		next: "Next project",
		projectFallback: "Visual overview coming soon",
		labConcept: "Exploration concept",
		labPrevious: "Previous experiments",
		labNext: "Next experiments",
		contactChannels: "Contact channels",
	},
	ru: {
		hub: {
			idea: "Начать с задачи. Сформировать идею, которую стоит воплотить.",
			development: "Связать продуктовые решения с продуманной инженерией.",
			ai: "Применять AI там, где он помогает решать реальные задачи.",
			users: "Создавать для людей и учиться на опыте использования продукта.",
		},
		hubPrompt: "Исследуйте путь от идеи к продукту.",
		featured: "Избранные продукты",
		close: "Закрыть",
		project: "Проект",
		device: "Устройство",
		previous: "Предыдущий проект",
		next: "Следующий проект",
		projectFallback: "Визуальный обзор скоро появится",
		labConcept: "Идея эксперимента",
		labPrevious: "Предыдущие эксперименты",
		labNext: "Следующие эксперименты",
		contactChannels: "Каналы связи",
	},
} satisfies Record<SiteLocale, unknown>;
export const devices = ["MacBook", "iPad", "iPhone"] as const;
export type ShowcaseDevice = (typeof devices)[number];
export function defaultDevice(width: number): ShowcaseDevice {
	return width < 768 ? "iPhone" : width < 1200 ? "iPad" : "MacBook";
}
export function wrapProject(index: number, count: number) {
	return ((index % count) + count) % count;
}

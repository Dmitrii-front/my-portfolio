import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import type { LocalizedText } from "../../src/lib/content";
import { editorDemoFixture } from "../../src/lib/cms/editor-demo-fixture";
import {
	type CatalogEntry,
	type PublishedCatalog,
	InMemoryProjectCatalog,
} from "../../src/lib/cms/project-catalogue";
import "./editor.css";

const actor = { id: "local-demo-owner", role: "owner" } as const;
type Locale = "ru" | "en";
const example = editorDemoFixture;
const newCatalog = () => {
	const { entries, policy } = example();
	return new InMemoryProjectCatalog(entries, policy);
};
const textFields = [
	["category", "Категория"],
	["summary", "Краткое описание"],
	["role", "Роль"],
	["status", "Статус"],
	["ownership", "Вклад и владение"],
] as const;
const caseFields = [
	["problem", "Проблема"],
	["solution", "Решение"],
	["process", "Процесс"],
	["architecture", "Архитектура"],
	["challenges", "Сложности"],
	["results", "Результат"],
] as const;
const errorLabels: Record<string, string> = {
	"Missing project translation": "Заполни обязательные поля на обоих языках.",
	"Missing case translation":
		"Заполни обязательный текст кейса на обоих языках.",
	"No featured project": "Нужен хотя бы один активный избранный проект.",
	"Missing reviewed case media": "Для публикации нужна проверенная обложка.",
	"Unapproved screen or missing alt":
		"Медиа не утверждено или не заполнено описание.",
	"Referenced project cannot be archived":
		"Проект используется в других разделах.",
	"Invalid or duplicate ID or slug":
		"ID или slug невалиден или уже существует.",
	"Unapproved screen": "Медиа не утверждено.",
};
function formatError(e: unknown) {
	const s = e instanceof Error ? e.message : String(e);
	return errorLabels[s] || s;
}
function clone<T>(v: T): T {
	return structuredClone(v);
}
function App() {
	const [catalog] = useState(newCatalog);
	const [draft, setDraft] = useState(() => catalog.readDraft(actor));
	const [entries, setEntries] = useState(() => clone(draft.entries));
	const [published, setPublished] = useState(() => catalog.readPublished());
	const [selected, setSelected] = useState(entries[0]?.id ?? "");
	const [locale, setLocale] = useState<Locale>("ru");
	const [view, setView] = useState<"draft" | "published">("draft");
	const [tab, setTab] = useState<"overview" | "case" | "media">("overview");
	const [device, setDevice] = useState<"MacBook" | "iPad" | "iPhone">(
		"MacBook",
	);
	const [message, setMessage] = useState("");
	const [error, setError] = useState("");
	const [confirm, setConfirm] = useState<"publish" | "rollback" | null>(null);
	const [releases, setReleases] = useState([published.version]);
	const [targetVersion, setTargetVersion] = useState(1);
	const dialog = useRef<HTMLDialogElement>(null);
	const modalTrigger = useRef<HTMLButtonElement | null>(null);
	const active = entries.find((e) => e.id === selected);
	const dirty = JSON.stringify(entries) !== JSON.stringify(draft.entries);
	const projectChanged = (id: string) =>
		JSON.stringify(entries.find((e) => e.id === id)) !==
		JSON.stringify(draft.entries.find((e) => e.id === id));
	const pending =
		JSON.stringify(
			draft.entries
				.filter((e) => !e.archived)
				.map(({ id, project, caseStudy, screens, featured }) => ({
					id,
					project,
					caseStudy,
					screens,
					featured,
				})),
		) !== JSON.stringify(published.projects);
	const changes = draft.entries.flatMap((entry, index) => {
		const before = published.projects.find((e) => e.id === entry.id);
		if (entry.archived)
			return before ? [`${entry.project.title}: архивирование`] : [];
		if (!before) return [`${entry.project.title}: новый проект`];
		const changed = [
			...(before.project.title !== entry.project.title ? ["название"] : []),
			...textFields
				.filter(
					([key]) =>
						JSON.stringify(before.project[key]) !==
						JSON.stringify(entry.project[key]),
				)
				.map(([, label]) => label.toLowerCase()),
			...(JSON.stringify(before.project.responsibilities) !==
			JSON.stringify(entry.project.responsibilities)
				? ["обязанности"]
				: []),
			...(JSON.stringify(before.caseStudy) !== JSON.stringify(entry.caseStudy)
				? ["кейс"]
				: []),
			...(JSON.stringify(before.screens) !== JSON.stringify(entry.screens)
				? ["медиа"]
				: []),
			...(before.featured !== entry.featured ? ["избранное"] : []),
			...(published.projects.findIndex((e) => e.id === entry.id) !==
			draft.entries.slice(0, index).filter((e) => !e.archived).length
				? ["порядок"]
				: []),
		];
		return changed.length
			? [`${entry.project.title}: ${changed.join(", ")}`]
			: [];
	});
	const feedback = (s: string) => {
		setError("");
		setMessage(s);
	};
	const fail = (e: unknown) => {
		setMessage("");
		setError(formatError(e));
	};
	function edit(fn: (entry: CatalogEntry) => void) {
		setEntries((prev) =>
			prev.map((e) => {
				if (e.id !== selected) return e;
				const copy = clone(e);
				fn(copy);
				return copy;
			}),
		);
		setError("");
		setMessage("");
	}
	function change(id: string) {
		setSelected(id);
		setDevice("MacBook");
		setTab("overview");
	}
	function move(id: string, offset: number) {
		setEntries((prev) => {
			const from = prev.findIndex((e) => e.id === id),
				to = from + offset;
			if (to < 0 || to >= prev.length) return prev;
			const next = [...prev];
			[next[from], next[to]] = [next[to], next[from]];
			return next;
		});
		setMessage("");
	}
	function save() {
		try {
			const next = catalog.saveDraft(actor, draft.revision, entries);
			setDraft(next);
			setEntries(clone(next.entries));
			feedback(
				`Черновик сохранён · редакция ${next.revision}. Опубликованная версия не изменилась.`,
			);
		} catch (e) {
			fail(e);
		}
	}
	function open(type: "publish" | "rollback", btn: HTMLButtonElement) {
		if (dirty) {
			fail(new Error("Сначала сохрани черновик."));
			return;
		}
		modalTrigger.current = btn;
		setConfirm(type);
		if (type === "rollback") setTargetVersion(releases[0]);
		dialog.current?.showModal();
	}
	function close() {
		dialog.current?.close();
		setConfirm(null);
		modalTrigger.current?.focus();
	}
	function record(next: PublishedCatalog) {
		setPublished(next);
		setReleases((prev) => [...prev, next.version]);
		setView("published");
	}
	function apply() {
		try {
			if (confirm === "publish") {
				record(catalog.publish(actor, draft.revision, published.version));
				feedback(
					"Создана новая демонстрационная публикация. Настоящий сайт не изменён.",
				);
			} else if (confirm === "rollback") {
				record(catalog.rollback(actor, targetVersion, published.version));
				feedback(
					"Предыдущая версия восстановлена новым релизом. Черновик сохранён.",
				);
			}
			close();
		} catch (e) {
			close();
			fail(e);
		}
	}
	function listField(
		title: string,
		items: LocalizedText[],
		update: (next: LocalizedText[]) => void,
		required = false,
	) {
		return (
			<fieldset className="list-field">
				<legend>
					{title}
					{required && " *"}
				</legend>
				{items.map((item, index) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: paragraph fields are controlled and indexed in the domain; no child state is retained.
					<div className="list-item" key={index}>
						<label>
							{title} {index + 1} · {locale.toUpperCase()}
							<textarea
								rows={3}
								value={item[locale]}
								onChange={(e) =>
									update(
										items.map((x, i) =>
											i === index ? { ...x, [locale]: e.target.value } : x,
										),
									)
								}
							/>
						</label>
						<button
							className="quiet"
							type="button"
							onClick={() => update(items.filter((_, i) => i !== index))}
							disabled={required && items.length <= 1}
							aria-label={`Убрать ${title} ${index + 1}`}
						>
							Убрать
						</button>
					</div>
				))}
				<button
					className="quiet"
					type="button"
					onClick={() => update([...items, { en: "", ru: "" }])}
				>
					+ Добавить абзац
				</button>
			</fieldset>
		);
	}
	const visible = (
		view === "draft" ? entries.filter((e) => !e.archived) : published.projects
	).find((e) => e.id === selected);
	const list =
		view === "draft" ? entries.filter((e) => !e.archived) : published.projects;
	return (
		<div className="app">
			<header className="top">
				<div className="brand">
					<span className="brand-dot" />
					Portfolio<span className="slash">/</span>
					<span className="muted">CMS</span>
				</div>
				<span className="demo-badge">Локальное демо · без данных клиентов</span>
			</header>
			<nav className="mobile-jump" aria-label="Быстрый переход">
				<a href="#catalog">Проекты</a>
				<a href="#editor">Редактор</a>
				<a href="#preview">Предпросмотр</a>
			</nav>
			<main className="layout">
				<aside className="sidebar" id="catalog">
					<div className="eyebrow">КАТАЛОГ</div>
					<div className="sidebar-title">
						Проекты <span>{entries.length}</span>
					</div>
					<div className="project-list">
						{entries.map((e, index) => (
							<div className="project-row" key={e.id}>
								<button
									type="button"
									className={selected === e.id ? "project active" : "project"}
									aria-pressed={selected === e.id}
									onClick={() => change(e.id)}
								>
									<span className="number">
										{String(index + 1).padStart(2, "0")}
									</span>
									<span>
										<strong>{e.project.title || "Без названия"}</strong>
										<small>
											{e.archived
												? "В архиве"
												: e.featured
													? "Избранный"
													: "Обычный"}
											{projectChanged(e.id) ? " · Изменён" : ""}
										</small>
									</span>
								</button>
								<div className="reorder">
									<button
										type="button"
										aria-label={`Поднять ${e.project.title}`}
										disabled={index === 0}
										onClick={() => move(e.id, -1)}
									>
										↑
									</button>
									<button
										type="button"
										aria-label={`Опустить ${e.project.title}`}
										disabled={index === entries.length - 1}
										onClick={() => move(e.id, 1)}
									>
										↓
									</button>
								</div>
							</div>
						))}
					</div>
					<section className="release-summary">
						<div className="eyebrow">ВЕРСИИ</div>
						<dl>
							<div>
								<dt>Черновик</dt>
								<dd>r{draft.revision}</dd>
							</div>
							<div>
								<dt>Опубликовано</dt>
								<dd>v{published.version}</dd>
							</div>
							<div>
								<dt>Состояние</dt>
								<dd>
									{dirty
										? "Не сохранено"
										: pending
											? "К публикации"
											: "Синхронно"}
								</dd>
							</div>
						</dl>
						<button
							className="secondary"
							type="button"
							disabled={dirty || releases.length < 2}
							onClick={(e) => open("rollback", e.currentTarget)}
						>
							Откат публикации
						</button>
					</section>
					<p className="small">
						Это отдельный прототип. Публикация здесь — только симуляция; все
						изменения исчезнут при обновлении страницы.
					</p>
				</aside>
				<section className="editor" id="editor" aria-label="Редактор проекта">
					<div className="editor-head">
						<div>
							<div className="eyebrow">РЕДАКТОР ПРОЕКТА</div>
							<h1>{active?.project.title || "Проекты"}</h1>
							{active && <p className="small slug">/{active.project.slug}</p>}
						</div>
						<fieldset className="segments" aria-label="Язык контента">
							{(["ru", "en"] as const).map((l) => (
								<button
									type="button"
									key={l}
									aria-pressed={locale === l}
									onClick={() => setLocale(l)}
								>
									{l.toUpperCase()}
								</button>
							))}
						</fieldset>
					</div>
					{active && (
						<>
							<fieldset className="tabs" aria-label="Разделы редактора">
								{(
									[
										["overview", "Основное"],
										["case", "Кейс"],
										["media", "Медиа"],
									] as const
								).map(([key, label]) => (
									<button
										type="button"
										key={key}
										aria-pressed={tab === key}
										onClick={() => setTab(key)}
									>
										{label}
									</button>
								))}
							</fieldset>
							{tab === "overview" && (
								<div className="fields">
									<label>
										Название проекта
										<input
											value={active.project.title}
											onChange={(e) =>
												edit((x) => {
													x.project.title = e.target.value;
												})
											}
										/>
									</label>
									{textFields.map(([key, label]) => (
										<label key={key}>
											{label} · {locale.toUpperCase()} *
											<textarea
												rows={key === "summary" || key === "ownership" ? 3 : 1}
												value={active.project[key][locale]}
												onChange={(e) =>
													edit((x) => {
														x.project[key][locale] = e.target.value;
													})
												}
											/>
										</label>
									))}
									{listField(
										"Обязанности",
										active.project.responsibilities,
										(next) =>
											edit((x) => {
												x.project.responsibilities = next;
											}),
										true,
									)}
									<label className="check">
										<input
											type="checkbox"
											checked={active.featured}
											onChange={(e) =>
												edit((x) => {
													x.featured = e.target.checked;
												})
											}
										/>
										<span>Показывать в избранных проектах</span>
									</label>
									<label className="check">
										<input
											type="checkbox"
											checked={active.archived}
											onChange={(e) =>
												edit((x) => {
													x.archived = e.target.checked;
												})
											}
										/>
										<span>Архивировать (скрыть только после публикации)</span>
									</label>
								</div>
							)}
							{tab === "case" && (
								<div className="fields">
									{caseFields.map(([key, label]) => (
										<div key={key}>
											{listField(
												label,
												active.caseStudy[key] ?? [],
												(next) =>
													edit((x) => {
														x.caseStudy[key] = next;
													}),
												key === "problem" || key === "results",
											)}
										</div>
									))}
								</div>
							)}
							{tab === "media" && (
								<div className="fields">
									<p className="small">
										Демонстрационные заглушки — не реальные скриншоты. Загрузка
										файлов пока отключена.
									</p>
									{(["MacBook", "iPad", "iPhone"] as const).map((d) => (
										<div key={d} className="media-item">
											<strong>{d}</strong>
											{active.screens[d] ? (
												<>
													<span className="small">
														{active.screens[d].width} ×{" "}
														{active.screens[d].height} · утверждённая
														демо-заглушка
													</span>
													<label>
														Alt · {locale.toUpperCase()}
														<textarea
															rows={2}
															value={active.screens[d].alt[locale]}
															onChange={(e) =>
																edit((x) => {
																	const s = x.screens[d];
																	if (s) s.alt[locale] = e.target.value;
																})
															}
														/>
													</label>
												</>
											) : (
												<span className="small">Вариант недоступен</span>
											)}
										</div>
									))}
									<label>
										Подпись обложки · {locale.toUpperCase()}
										<textarea
											rows={2}
											value={active.caseStudy.media.caption[locale]}
											onChange={(e) =>
												edit((x) => {
													x.caseStudy.media.caption[locale] = e.target.value;
												})
											}
										/>
									</label>
								</div>
							)}
							<div className="save-bar">
								<button
									className="secondary"
									type="button"
									disabled={!dirty}
									onClick={save}
								>
									Сохранить черновик
								</button>
								<button
									className="primary"
									type="button"
									disabled={dirty || !pending}
									onClick={(e) => open("publish", e.currentTarget)}
								>
									Опубликовать в демо
								</button>
							</div>
						</>
					)}
					<div aria-live="polite" role="status" className="message">
						{message}
					</div>
					{error && (
						<p role="alert" className="error">
							{error}
						</p>
					)}
				</section>
				<section className="preview" id="preview" aria-label="Предпросмотр">
					<div className="preview-head">
						<div className="eyebrow">ПРЕДПРОСМОТР · {locale.toUpperCase()}</div>
						<div className="segments">
							<button
								type="button"
								aria-pressed={view === "draft"}
								onClick={() => setView("draft")}
							>
								Черновик
							</button>
							<button
								type="button"
								aria-pressed={view === "published"}
								onClick={() => setView("published")}
							>
								Публикация v{published.version}
							</button>
						</div>
					</div>
					<div className="preview-body">
						<div className="small">Порядок проектов</div>
						<ol className="preview-list">
							{list.map((e) => (
								<li key={e.id}>
									<button
										type="button"
										aria-pressed={e.id === selected}
										onClick={() => change(e.id)}
									>
										{e.project.title || "Без названия"}
									</button>
									{e.featured && <span>Избранный</span>}
								</li>
							))}
						</ol>
						{visible ? (
							<>
								<div className="device-preview">
									<div className="device-bar">
										{(["MacBook", "iPad", "iPhone"] as const).map((d) => (
											<button
												type="button"
												key={d}
												aria-pressed={device === d}
												disabled={!visible.screens[d]}
												onClick={() => setDevice(d)}
											>
												{d}
											</button>
										))}
									</div>
									<div className={`mock-screen ${device.toLowerCase()}`}>
										<div>
											<span className="mock-line" />
											<strong>DEMO</strong>
											<small>
												{visible.screens[device]?.alt[locale] ??
													"Вариант недоступен"}
											</small>
										</div>
									</div>
								</div>
								<div className="case-preview">
									<div className="eyebrow">
										{visible.project.category[locale]}
									</div>
									<h2>{visible.project.title}</h2>
									<p>{visible.project.summary[locale] || "Нет перевода"}</p>
									<div className="small">{visible.project.role[locale]}</div>
									<h3>Проблема</h3>
									<p className="paragraphs">
										{visible.caseStudy.problem
											.map((p) => p[locale])
											.join("\n\n")}
									</p>
									<h3>Результат</h3>
									<p className="paragraphs">
										{visible.caseStudy.results
											.map((p) => p[locale])
											.join("\n\n")}
									</p>
								</div>
							</>
						) : (
							<p className="small">Проект отсутствует в выбранной версии.</p>
						)}
					</div>
				</section>
			</main>
			<dialog
				ref={dialog}
				onCancel={() => {
					setConfirm(null);
					modalTrigger.current?.focus();
				}}
				aria-labelledby="confirm-title"
			>
				<h2 id="confirm-title">
					{confirm === "publish"
						? "Опубликовать демо?"
						: "Откатить демо-публикацию?"}
				</h2>
				{confirm === "publish" ? (
					<>
						<p>
							Будет создана новая версия из сохранённой редакции r
							{draft.revision}. Текущий внешний сайт не изменится.
						</p>
						<ul>
							{changes.map((c) => (
								<li key={c}>{c}</li>
							))}
						</ul>
					</>
				) : (
					<label>
						Восстановить версию
						<select
							value={targetVersion}
							onChange={(e) => setTargetVersion(Number(e.target.value))}
						>
							{releases
								.filter((v) => v !== published.version)
								.map((v) => (
									<option key={v} value={v}>
										v{v}
									</option>
								))}
						</select>
					</label>
				)}
				<div className="dialog-actions">
					<button type="button" onClick={close} className="secondary">
						Отмена
					</button>
					<button type="button" className="primary" onClick={apply}>
						Подтвердить
					</button>
				</div>
			</dialog>
		</div>
	);
}
const root = document.getElementById("root");
if (!root) throw new Error("Editor root missing");
createRoot(root).render(<App />);

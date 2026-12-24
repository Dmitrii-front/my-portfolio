"use client";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import { interactionCopy, projectSelectionEvent } from "@/lib/home-content";
import { projects } from "@/lib/projects";
import type { SiteLocale } from "@/lib/site-config";
import { Arrow } from "@/components/ui/arrow";
import { Enhancement } from "@/components/three/enhancement";
import { HubSculpture } from "./hub-sculpture";
const nodes = ["idea", "development", "ai", "users"] as const;
const paths = [
	"M105 74 H140",
	"M326 155 H338",
	"M105 224 H114",
	"M326 297 H338",
];
export function ProductHub({
	labels,
	locale,
}: {
	labels: Dictionary["hero"];
	locale: SiteLocale;
}) {
	const [active, setActive] = useState<(typeof nodes)[number] | null>(null);
	const [expanded, setExpanded] = useState(false);
	const trigger = useRef<HTMLButtonElement>(null);
	const root = useRef<HTMLFieldSetElement>(null);
	const stage = useRef<HTMLDivElement>(null);
	const [visible, setVisible] = useState(false);
	useEffect(() => {
		const observer = new IntersectionObserver(([entry]) =>
			setVisible(entry.isIntersecting),
		);
		if (root.current) observer.observe(root.current);
		return () => observer.disconnect();
	}, []);
	const copy = interactionCopy[locale];
	return (
		<fieldset
			className="hub-composition"
			id="product-hub"
			ref={root}
			aria-label={labels.hub}
			onKeyDown={(event) => {
				if (event.key === "Escape") {
					setExpanded(false);
					setActive(null);
					trigger.current?.focus();
				}
			}}
		>
			<div
				className="product-hub"
				ref={stage}
				data-active={active ?? ""}
				data-expanded={expanded}
			>
				<HubSculpture active={active} />
				<Enhancement
					hostRef={stage}
					scene="hub"
					active={active}
					expanded={expanded}
				/>
				<svg
					className="hub-connections"
					viewBox="0 0 440 400"
					fill="none"
					aria-hidden="true"
				>
					{nodes.map((node, index) => (
						<path
							key={node}
							d={paths[index]}
							data-lit={active === node}
							style={{
								animationDelay: `calc(var(--duration-fast) + ${index} * var(--stagger))`,
							}}
						/>
					))}
					{active && visible && (
						<path
							className="hub-pulse"
							data-active="true"
							d={paths[nodes.indexOf(active)]}
						/>
					)}
				</svg>
				<button
					type="button"
					ref={trigger}
					className="hub-node hub-products"
					aria-expanded={expanded}
					aria-controls="hub-featured"
					onClick={() => {
						setExpanded(!expanded);
						setActive(null);
					}}
				>
					{labels.products}
					<span className="hub-product-arrow" aria-hidden="true">
						<Arrow diagonal />
					</span>
				</button>
				{nodes.map((node, index) => (
					<button
						type="button"
						key={node}
						className={`hub-node hub-${node}`}
						aria-label={labels[node]}
						aria-pressed={active === node}
						aria-describedby="hub-context"
						style={{
							animationDelay: `calc(var(--duration-normal) + ${index} * var(--stagger))`,
						}}
						onPointerEnter={(event) => {
							if (event.pointerType === "mouse") setActive(node);
						}}
						onFocus={() => setActive(node)}
						onClick={() => {
							setActive(node);
							setExpanded(false);
						}}
					>
						<span className="hub-annotation">
							{node === "ai"
								? labels[node]
								: labels[node][0] +
									labels[node].slice(1).toLocaleLowerCase(locale)}
						</span>
					</button>
				))}
			</div>
			<div className="hub-context" id="hub-context" aria-live="polite">
				<span>{active ? copy.hub[active] : copy.hubPrompt}</span>
			</div>
			<div className="hub-featured" id="hub-featured" hidden={!expanded}>
				<p className="eyebrow">{copy.featured}</p>
				<div>
					{projects.map((project) => (
						<a
							key={project.slug}
							href={`#work-${project.slug}`}
							onClick={() => {
								setExpanded(false);
								window.dispatchEvent(
									new CustomEvent(projectSelectionEvent, {
										detail: project.slug,
									}),
								);
							}}
						>
							{project.title}
							<Arrow diagonal />
						</a>
					))}
				</div>
			</div>
		</fieldset>
	);
}

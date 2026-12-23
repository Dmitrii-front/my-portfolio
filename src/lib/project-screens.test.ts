import { existsSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { devices } from "./home-content";
import {
	availableProjectDevices,
	projectScreen,
	resolveProjectDevice,
	screenWidths,
	screenWidthFor,
} from "./project-screens";
import { projects } from "./projects";
import { publicContacts } from "./site-config";

describe("audited public assets and contacts", () => {
	it("offers only verified variants and resolves preferences without inventing a device", () => {
		for (const slug of ["pnlwise", "healthy", "portfolio"] as const) {
			expect(availableProjectDevices(slug)).toEqual(
				slug === "healthy" ? ["MacBook"] : devices,
			);
			for (const preferred of devices)
				expect(resolveProjectDevice(slug, preferred)).toBe(
					slug === "healthy" ? "MacBook" : preferred,
				);
		}
	});
	it("contains seven verified screen sources and bounded web derivatives", () => {
		let count = 0;
		for (const project of projects)
			for (const device of devices) {
				const screen = projectScreen(project.slug, device);
				if (!screen) continue;
				count++;
				expect(screen.width / screen.height).toBeCloseTo(
					device === "MacBook"
						? 1.736
						: device === "iPad"
							? 1536 / 1152
							: 780 / 1688,
					2,
				);
				expect(screen.alt.en).toBeTruthy();
				expect(screen.alt.ru).toBeTruthy();
				for (const width of screenWidths(screen)) {
					expect(width).toBeLessThanOrEqual(screen.width);
					const path = `public${screen.base}-${width}.webp`;
					expect(existsSync(path)).toBe(true);
					expect(statSync(path).size).toBeLessThan(150_000);
				}
			}
		expect(count).toBe(7);
		expect(screenWidthFor([390, 640, 780], 1280)).toBe(780);
	});
	it("keeps confirmed destinations in fan order, without telephone or WhatsApp", () => {
		expect(publicContacts.map((channel) => channel.href)).toEqual([
			"https://t.me/to4ka_gr",
			"https://www.linkedin.com/in/dmitrii-nadtochii",
			"https://github.com/Dmitrii-front",
			"mailto:d.nadtochii.dev@gmail.com",
		]);
	});
});

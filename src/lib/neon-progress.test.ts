import { describe, expect, it } from "vitest";
import { sampleArc, arcAtY, pointAtArc } from "./neon-progress";
describe("scroll-aligned arc lookup", () => {
	it("handles SVG DOMPoint-style getters and samples once", () => {
		class Point {
			constructor(private d: number) {}
			get x() {
				return this.d * 0.5;
			}
			get y() {
				return (this.d * this.d) / 100;
			}
		}
		let calls = 0;
		const table = sampleArc({
			getTotalLength: () => 100,
			getPointAtLength: (distance: number) => {
				calls++;
				return new Point(distance);
			},
		} as unknown as SVGPathElement);
		expect(arcAtY(table, 25)).toBeCloseTo(50, 0);
		expect(pointAtArc(table, 50).x).toBeCloseTo(25, 3);
		const original = calls;
		for (let i = 0; i < 100; i++) {
			arcAtY(table, i);
			pointAtArc(table, i);
		}
		expect(calls).toBe(original);
	});
	it("clamps the line at each endpoint", () => {
		const table = sampleArc({
			getTotalLength: () => 100,
			getPointAtLength: (d) => ({ x: d, y: d + 20 }),
		} as SVGPathElement);
		expect(arcAtY(table, -1)).toBe(0);
		expect(arcAtY(table, 200)).toBe(100);
		expect(pointAtArc(table, 200)).toEqual({ x: 100, y: 120 });
	});
});

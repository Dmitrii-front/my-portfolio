/** Cache actual SVG arc geometry only when the path changes, not on scrolling. */
type Sample = { distance: number; x: number; y: number };
export type ArcTable = { length: number; points: Sample[] };
export function sampleArc(
	path: Pick<SVGPathElement, "getTotalLength" | "getPointAtLength">,
): ArcTable {
	const length = path.getTotalLength();
	const segments = Math.max(1, Math.ceil(length / 8));
	const points = Array.from({ length: segments + 1 }, (_, i) => {
		const distance = (length * i) / segments;
		const point = path.getPointAtLength(distance);
		// A DOMPoint exposes x/y as prototype getters, not enumerable own properties.
		return { distance, x: point.x, y: point.y };
	});
	return { length, points };
}
function between(
	points: Sample[],
	value: number,
	key: "distance" | "y",
): [Sample, Sample] {
	let low = 0,
		high = points.length - 1;
	while (high - low > 1) {
		const mid = (low + high) >> 1;
		if (points[mid][key] <= value) low = mid;
		else high = mid;
	}
	return [points[low], points[high]];
}
export function arcAtY(table: ArcTable, y: number) {
	const last = table.points[table.points.length - 1];
	if (y <= table.points[0].y) return 0;
	if (y >= last.y) return table.length;
	const [a, b] = between(table.points, y, "y");
	const mix = b.y === a.y ? 0 : (y - a.y) / (b.y - a.y);
	return a.distance + (b.distance - a.distance) * mix;
}
export function pointAtArc(table: ArcTable, distance: number) {
	const value = Math.max(0, Math.min(table.length, distance));
	const [a, b] = between(table.points, value, "distance");
	const mix =
		b.distance === a.distance
			? 0
			: (value - a.distance) / (b.distance - a.distance);
	return { x: a.x + (b.x - a.x) * mix, y: a.y + (b.y - a.y) * mix };
}

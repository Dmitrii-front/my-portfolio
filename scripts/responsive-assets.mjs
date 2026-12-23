import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const sharp = require(
	require.resolve("sharp", { paths: [require.resolve("next/package.json")] }),
);
const sources = [
	[
		"portfolio-mobile",
		"84073df7abc9451e4ff7992a947e5c350ea6e3fc67aaea473c78e333b0f3c38c",
		780,
		1688,
		[390, 640, 780],
	],
	[
		"portfolio-tablet",
		"33c25488086a02ede6b6b948fcf9e0b477a2e384df7eb772a288693823a7ffdb",
		1536,
		1152,
		[640, 1280],
	],
	[
		"pnlwise-mobile",
		"549c5a19ba5c08d72e0229df3d20983ba45831426984aa5ea29d889cc6ab98b7",
		780,
		1688,
		[390, 640, 780],
	],
	[
		"pnlwise-tablet",
		"2abbfa472abf6b08b1856fa6b45f22cab7e8d930de3a6f48875cbc65cd55ec49",
		1536,
		1152,
		[640, 1280],
	],
];
for (const [name, hash, width, height, derivatives] of sources) {
	const input = await readFile(`assets/sources/${name}.png`);
	const meta = await sharp(input).metadata();
	if (
		meta.width !== width ||
		meta.height !== height ||
		createHash("sha256").update(input).digest("hex") !== hash
	)
		throw new Error(`Re-audit changed source: ${name}`);
	for (const size of derivatives) {
		const result = await sharp(input)
			.resize({ width: size, withoutEnlargement: true })
			.webp({ quality: 88, effort: 6 })
			.toFile(`public/projects/${name}-${size}.webp`);
		console.log(name, result.width, result.height, result.size);
	}
}

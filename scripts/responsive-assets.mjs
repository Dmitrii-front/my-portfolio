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
		"612c3b1fd5bac941a751b7a2553f9d01cbed99fbf6ad559024867439daabe2cb",
		780,
		1688,
		[390, 640, 780],
	],
	[
		"portfolio-tablet",
		"373dc867a66f5f8c578c42d7e15c4428a8096afc391fa8ad13279dfd68440e06",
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
for (const [name, hash, width, height, derivatives] of sources.filter(
	(source) =>
		process.argv[2] !== "--portfolio" || source[0].startsWith("portfolio-"),
)) {
	const inputName = name.startsWith("portfolio-")
		? name.replace("portfolio-", "portfolio-integrated-")
		: name;
	const input = await readFile(`assets/sources/${inputName}.png`);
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

// Shared layer stations and the non-WebGL/reduced-motion illustration.
export const hubLayers = [
	{ id: "idea", y: 74, color: "#b38be9" },
	{ id: "development", y: 155, color: "#aea8bd" },
	{ id: "ai", y: 224, color: "#8f9ddb" },
	{ id: "users", y: 297, color: "#8f879f" },
] as const;

export function HubSculpture({ active }: { active: string | null }) {
	return (
		<svg
			className="hub-sculpture"
			viewBox="0 0 440 400"
			aria-hidden="true"
			fill="none"
		>
			<defs>
				<linearGradient id="hub-metal" x1="0" y1="0" x2="1" y2="1">
					<stop stopColor="#88828f" />
					<stop offset=".22" stopColor="#4e4959" />
					<stop offset=".55" stopColor="#85808f" />
					<stop offset="1" stopColor="#24212b" />
				</linearGradient>
				<linearGradient id="hub-edge" x1="0" y1="0" x2="0" y2="1">
					<stop stopColor="#67616e" />
					<stop offset=".66" stopColor="#23212c" />
					<stop offset="1" stopColor="#111119" />
				</linearGradient>
				<linearGradient id="hub-glass" x1="0" y1="0" x2="1" y2="1">
					<stop stopColor="#424e85" stopOpacity=".95" />
					<stop offset=".48" stopColor="#22233f" stopOpacity=".96" />
					<stop offset="1" stopColor="#424374" />
				</linearGradient>
				<linearGradient id="hub-base" x1="0" y1="0" x2="1" y2="1">
					<stop stopColor="#555260" />
					<stop offset=".55" stopColor="#26242e" />
					<stop offset="1" stopColor="#17171d" />
				</linearGradient>
				<linearGradient id="hub-prism" x1="0" y1="0" x2="1" y2="1">
					<stop stopColor="#cab0f7" />
					<stop offset=".46" stopColor="#6945a8" />
					<stop offset="1" stopColor="#311b55" />
				</linearGradient>
				<linearGradient id="hub-prism-light" x1="0" y1="1" x2="1" y2="0">
					<stop stopColor="#dac2ff" />
					<stop offset=".4" stopColor="#8057b9" />
					<stop offset="1" stopColor="#483263" />
				</linearGradient>
			</defs>
			<path d="M220 112 V302" stroke="#ad80f5" strokeWidth="5" opacity=".13" />
			<path
				d="M220 112 V302"
				stroke="#ceadff"
				strokeWidth="1.3"
				opacity=".86"
			/>
			<g
				data-hub-layer="users"
				data-lit={active === "users"}
				transform="translate(220 297)"
			>
				<path
					d="M-106 0 0 43 106 0V20L0 63-106 20Z"
					fill="url(#hub-edge)"
					stroke="#39343e"
				/>
				<path
					d="M-106 0 0-43 106 0 0 43Z"
					fill="url(#hub-base)"
					stroke="#77717e"
					strokeWidth=".8"
				/>
				<path d="M-68 0 0-27 68 0 0 27Z" fill="#1c1b25" stroke="#423d4c" />
				<ellipse cx="0" cy="0" rx="3" ry="1.5" fill="#d6b7ff" />
			</g>
			<g
				data-hub-layer="ai"
				data-lit={active === "ai"}
				transform="translate(220 224)"
			>
				<path
					d="M-106 0 0 44 106 0V12L0 56-106 12Z"
					fill="#242745"
					stroke="#858aca"
					strokeWidth=".75"
				/>
				<path
					d="M-106 0 0-44 106 0 0 44Z"
					fill="url(#hub-glass)"
					stroke="#a7a9da"
					strokeWidth=".9"
				/>
				<path
					d="M-64 0-28-20 10-4 55-17 62 9 10 22-64 0M-28-20 10 22M10-4 62 9M10-4 10 22M-64 0 10-4M55-17 10 22"
					stroke="#b8a6e8"
					strokeWidth=".7"
					opacity=".7"
				/>
				{[
					[-64, 0],
					[-28, -20],
					[10, -4],
					[55, -17],
					[62, 9],
					[10, 22],
				].map(([x, y]) => (
					<circle key={`${x}:${y}`} cx={x} cy={y} r="1.8" fill="#dbcbff" />
				))}
			</g>
			<g
				data-hub-layer="development"
				data-lit={active === "development"}
				transform="translate(220 155)"
			>
				<path
					d="M-106 0 0 44 106 0V15L0 59-106 15Z"
					fill="url(#hub-edge)"
					stroke="#655f71"
				/>
				<path
					d="M-106 0 0-44 106 0 0 44Z"
					fill="url(#hub-metal)"
					stroke="#bab3c8"
					strokeWidth=".85"
				/>
				<path d="M-70 0 0-29 70 0 0 29Z" fill="#171421" stroke="#262230" />
				<path
					d="M-55 0-28-12-11-4V10M55 0 28-12 11-4V10M-28 12-14 6 0 12 14 6 28 12M0-23V0"
					stroke="#ad90f7"
					strokeOpacity=".79"
					strokeWidth=".8"
				/>
				{[
					[-83, 0],
					[0, -34],
					[83, 0],
					[0, 34],
				].map(([x, y]) => (
					<ellipse
						key={`${x}:${y}`}
						cx={x}
						cy={y}
						rx="3"
						ry="1.7"
						fill="#22212a"
						stroke="#bbb3c5"
						strokeWidth=".5"
					/>
				))}
			</g>
			<g data-hub-layer="idea" data-lit={active === "idea"}>
				<path
					d="M220 16 300 74 220 126 140 74Z"
					fill="url(#hub-prism)"
					stroke="#d9c1ff"
					strokeWidth=".85"
				/>
				<path d="M220 16 220 78 140 74Z" fill="#a581de" opacity=".75" />
				<path
					d="M220 16 300 74 220 78Z"
					fill="url(#hub-prism-light)"
					stroke="#b697e6"
					strokeWidth=".6"
				/>
				<path
					d="M140 74 220 78 220 126Z"
					fill="#513b8a"
					stroke="#c4a7f2"
					strokeWidth=".6"
				/>
				<path
					d="M220 78 300 74 220 126Z"
					fill="url(#hub-prism-light)"
					stroke="#d0abff"
					strokeWidth=".6"
				/>
				<path d="M220 16 186 70 220 78 256 70Z" fill="#d7bfff" opacity=".19" />
			</g>
		</svg>
	);
}

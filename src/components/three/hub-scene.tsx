import { RoundedBox } from "@react-three/drei/core/RoundedBox";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import {
	BufferGeometry,
	Color,
	EdgesGeometry,
	Mesh,
	MeshBasicMaterial,
	PlaneGeometry,
	Scene,
	Float32BufferAttribute,
	ExtrudeGeometry,
	Path,
	PMREMGenerator,
	Shape,
	type Group,
} from "three";
import { hubLayers } from "@/components/home/hub-sculpture";
import { sceneDpr } from "@/lib/scene-quality";
import {
	HubClock,
	SceneLifecycle,
	useScenePointer,
	useRendererGuard,
} from "./scene-runtime";
import type { SceneProps } from "./scene-types";

// An entirely local studio light rig: no HDR downloads or tracking requests.
function Studio({ onFailure }: { onFailure: () => void }) {
	const { gl, scene, invalidate } = useThree();
	useEffect(() => {
		const previous = scene.environment;
		const previousIntensity = scene.environmentIntensity;
		const room = new Scene();
		room.background = new Color("#16121e");
		// Three slim local softboxes produce a deliberate edge reflection instead
		// of washing the entire front face in white.
		const panels = [
			{
				position: [-80, 60, 22],
				size: [28, 140],
				color: new Color("#d0c6e6").multiplyScalar(1.5),
			},
			{
				position: [82, 22, -45],
				size: [36, 110],
				color: new Color("#9481c3").multiplyScalar(1.1),
			},
			{
				position: [0, 95, -25],
				size: [105, 20],
				color: new Color("#acafd8").multiplyScalar(1.0),
			},
		];
		for (const panel of panels) {
			const mesh = new Mesh(
				new PlaneGeometry(panel.size[0], panel.size[1]),
				new MeshBasicMaterial({ color: panel.color }),
			);
			mesh.position.set(
				panel.position[0],
				panel.position[1],
				panel.position[2],
			);
			mesh.lookAt(0, 0, 0);
			room.add(mesh);
		}
		const generator = new PMREMGenerator(gl);
		let target: ReturnType<PMREMGenerator["fromScene"]> | undefined;
		try {
			target = generator.fromScene(room, 0.055);
			scene.environment = target.texture;
			scene.environmentIntensity = 0.8;
			invalidate();
		} catch {
			onFailure();
		} finally {
			room.traverse((object) => {
				if (object instanceof Mesh) {
					object.geometry.dispose();
					if (object.material instanceof MeshBasicMaterial)
						object.material.dispose();
				}
			});
			generator.dispose();
		}
		return () => {
			scene.environment = previous;
			scene.environmentIntensity = previousIntensity;
			target?.dispose();
		};
	}, [gl, scene, invalidate, onFailure]);
	return null;
}

type Point = readonly [number, number];

function Trace({
	from,
	to,
	color,
	opacity = 0.72,
	width = 0.75,
	z = 10,
}: {
	from: Point;
	to: Point;
	color: string;
	opacity?: number;
	width?: number;
	z?: number;
}) {
	const dx = to[0] - from[0];
	const dy = to[1] - from[1];
	return (
		<mesh
			position={[(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, z]}
			rotation={[0, 0, Math.atan2(dy, dx)]}
		>
			<boxGeometry args={[Math.hypot(dx, dy), width, 0.5]} />
			<meshBasicMaterial color={color} transparent opacity={opacity} />
		</mesh>
	);
}

function roundedPath<T extends Shape | Path>(path: T, s: number, r: number): T {
	const a = s / 2;
	path.moveTo(-a + r, -a);
	path.lineTo(a - r, -a);
	path.quadraticCurveTo(a, -a, a, -a + r);
	path.lineTo(a, a - r);
	path.quadraticCurveTo(a, a, a - r, a);
	path.lineTo(-a + r, a);
	path.quadraticCurveTo(-a, a, -a, a - r);
	path.lineTo(-a, -a + r);
	path.quadraticCurveTo(-a, -a, -a + r, -a);
	return path;
}

function Rim({
	size,
	radius,
	z,
	color,
	opacity,
}: {
	size: number;
	radius: number;
	z: number;
	color: string;
	opacity: number;
}) {
	const geometry = useMemo(() => {
		const points = roundedPath(new Path(), size, radius).getPoints(32);
		const result = new BufferGeometry();
		result.setAttribute(
			"position",
			new Float32BufferAttribute(
				points.flatMap((p) => [p.x, p.y, 0]),
				3,
			),
		);
		return result;
	}, [size, radius]);
	useEffect(() => () => geometry.dispose(), [geometry]);
	return (
		<lineLoop geometry={geometry} position={[0, 0, z]}>
			<lineBasicMaterial color={color} transparent opacity={opacity} />
		</lineLoop>
	);
}

function Frame({ lit }: { lit: boolean }) {
	const geometry = useMemo(() => {
		const shape = roundedPath(new Shape(), 149, 12);
		shape.holes.push(roundedPath(new Path(), 101, 9));
		const frame = new ExtrudeGeometry(shape, {
			depth: 13,
			bevelEnabled: true,
			bevelThickness: 2,
			bevelSize: 1.7,
			bevelSegments: 3,
			curveSegments: 10,
			steps: 1,
		});
		frame.translate(0, 0, -13 / 2);
		return frame;
	}, []);
	useEffect(() => () => geometry.dispose(), [geometry]);
	const color = lit ? "#c7a8ff" : "#9e80dc";
	const circuits: [Point, Point][] = [
		[
			[-39, -33],
			[-12, -33],
		],
		[
			[-12, -33],
			[-12, -10],
		],
		[
			[-12, -10],
			[0, 0],
		],
		[
			[39, 33],
			[12, 33],
		],
		[
			[12, 33],
			[12, 10],
		],
		[
			[12, 10],
			[0, 0],
		],
		[
			[-39, 23],
			[-26, 23],
		],
		[
			[-26, 23],
			[-26, 6],
		],
		[
			[-26, 6],
			[0, 0],
		],
		[
			[39, -23],
			[26, -23],
		],
		[
			[26, -23],
			[26, -6],
		],
		[
			[26, -6],
			[0, 0],
		],
	];
	return (
		<>
			<mesh geometry={geometry}>
				<meshStandardMaterial
					attach="material-0"
					color="#4b4555"
					roughness={0.61}
					metalness={0.28}
					emissive={color}
					emissiveIntensity={lit ? 0.1 : 0.015}
				/>
				<meshStandardMaterial
					attach="material-1"
					color="#46424c"
					roughness={0.36}
					metalness={0.72}
					emissive={color}
					emissiveIntensity={lit ? 0.05 : 0.008}
				/>
			</mesh>
			<RoundedBox
				args={[108, 108, 4]}
				position={[0, 0, -5]}
				radius={9}
				smoothness={3}
			>
				<meshBasicMaterial color={lit ? "#29203a" : "#171421"} />
			</RoundedBox>
			<Rim
				size={148}
				radius={12}
				z={8.75}
				color="#afa6c3"
				opacity={lit ? 0.83 : 0.52}
			/>
			<Rim size={103} radius={9} z={8.75} color="#a29ab1" opacity={0.35} />
			{circuits.map(([from, to]) => (
				<Trace
					key={`${from.join(":")}:${to.join(":")}`}
					from={from}
					to={to}
					color={color}
					z={-2.5}
					opacity={lit ? 1 : 0.64}
				/>
			))}
			{[-1, 1].flatMap((x) =>
				[-1, 1].map((y) => (
					<group key={`${x}:${y}`} position={[x * 61, y * 61, 8.6]}>
						<mesh rotation={[Math.PI / 2, 0, 0]}>
							<cylinderGeometry args={[4.5, 4.5, 0.6, 18]} />
							<meshStandardMaterial
								color="#22232c"
								metalness={0.74}
								roughness={0.36}
							/>
						</mesh>
						<Trace
							from={[-2.4, 0]}
							to={[2.4, 0]}
							color="#b1b1be"
							z={0.55}
							width={0.65}
						/>
						<Trace
							from={[0, -2.4]}
							to={[0, 2.4]}
							color="#b1b1be"
							z={0.55}
							width={0.65}
						/>
					</group>
				)),
			)}
		</>
	);
}

const network: Point[] = [
	[-39, 18],
	[-18, -29],
	[5, 4],
	[28, -21],
	[44, 23],
	[3, 40],
];
const links = [
	[0, 1],
	[0, 2],
	[0, 5],
	[1, 2],
	[1, 3],
	[2, 3],
	[2, 4],
	[2, 5],
	[3, 4],
	[4, 5],
] as const;

function Intelligence({ lit }: { lit: boolean }) {
	const color = lit ? "#d9ceff" : "#a8a8f6";
	return (
		<>
			<RoundedBox args={[151, 151, 15]} radius={7} smoothness={4}>
				<meshPhysicalMaterial
					color="#191b38"
					metalness={0.35}
					roughness={0.27}
					clearcoat={0.45}
					clearcoatRoughness={0.09}
					transmission={0.16}
					thickness={15}
					ior={1.48}
					emissive="#5355c2"
					emissiveIntensity={lit ? 0.16 : 0.035}
				/>
			</RoundedBox>
			<RoundedBox
				args={[145, 145, 0.8]}
				position={[0, 0, 7.5]}
				radius={6}
				smoothness={3}
			>
				<meshBasicMaterial
					color={lit ? "#32335c" : "#20213c"}
					transparent
					opacity={0.96}
				/>
			</RoundedBox>
			<Rim
				size={146}
				radius={6}
				z={8.3}
				color="#b5afe7"
				opacity={lit ? 0.95 : 0.52}
			/>
			{links.map(([i, j]) => (
				<Trace
					key={`${i}-${j}`}
					from={network[i]}
					to={network[j]}
					color={color}
					z={8.3}
					width={0.7}
					opacity={lit ? 0.97 : 0.52}
				/>
			))}
			{network.map(([x, y]) => (
				<mesh key={`${x}:${y}`} position={[x, y, 8.8]}>
					<sphereGeometry args={[lit ? 2 : 1.6, 10, 8]} />
					<meshBasicMaterial color={color} />
				</mesh>
			))}
		</>
	);
}

function Foundation({ lit }: { lit: boolean }) {
	return (
		<>
			<RoundedBox
				args={[144, 144, 8]}
				position={[0, 0, -13]}
				radius={7}
				smoothness={3}
			>
				<meshStandardMaterial
					color="#16171e"
					metalness={0.7}
					roughness={0.36}
				/>
			</RoundedBox>
			<RoundedBox args={[152, 152, 25]} radius={9} smoothness={4}>
				<meshStandardMaterial
					color="#22212a"
					metalness={0.28}
					roughness={0.65}
					emissive="#8966c3"
					emissiveIntensity={lit ? 0.1 : 0}
				/>
			</RoundedBox>
			<RoundedBox
				args={[95, 95, 2.5]}
				position={[0, 0, 13]}
				radius={6}
				smoothness={3}
			>
				<meshBasicMaterial color={lit ? "#30263c" : "#201c28"} />
			</RoundedBox>
			<Rim
				size={146}
				radius={8}
				z={12.7}
				color="#777287"
				opacity={lit ? 0.8 : 0.43}
			/>
			<Rim size={95} radius={6} z={14.4} color="#77628e" opacity={0.55} />
			<mesh position={[0, 0, 15]}>
				<sphereGeometry args={[lit ? 3.1 : 2.2, 12, 8]} />
				<meshBasicMaterial color="#d4b9ff" />
			</mesh>
		</>
	);
}

function Crystal({ lit }: { lit: boolean }) {
	// Eight individually lit facets create a cut violet crystal, rather
	// than a uniformly shaded geometric icon. All geometry is procedural.
	const geometry = useMemo(() => {
		const positions: number[] = [];
		const colors: number[] = [];
		const palette = [
			"#9365d1",
			"#64448d",
			"#7650b2",
			"#b38ae8",
			"#654193",
			"#9470ce",
			"#513471",
			"#a37ae2",
		];
		const upper = [0, 57, 0];
		const lower = [0, -53, 0];
		const ring = Array.from({ length: 8 }, (_, i) => {
			const angle = (Math.PI * 2 * i) / 8 + 0.19;
			return [88 * Math.cos(angle), 0, 71 * Math.sin(angle)];
		});
		const triangle = (p: number[], q: number[], r: number[], color: string) => {
			positions.push(...p, ...q, ...r);
			for (const point of [p, q, r]) {
				const c = new Color(color);
				const highlight = point[1] > 0 ? 0.45 : point[1] < 0 ? 0.61 : 0.06;
				c.lerp(new Color("#d7bbff"), highlight);
				colors.push(c.r, c.g, c.b);
			}
		};
		const crown = ring.map(([x, , z], i) => [
			x * 0.69,
			17 + (i % 2) * 2,
			z * 0.69,
		]);
		const pavilion = ring.map(([x, , z], i) => [
			x * 0.68,
			-15 - (i % 2) * 2,
			z * 0.68,
		]);
		for (let i = 0; i < 8; i++) {
			const next = (i + 1) % 8;
			triangle(upper, crown[next], crown[i], palette[i]);
			triangle(crown[i], crown[next], ring[i], palette[(i + 1) % 8]);
			triangle(crown[next], ring[next], ring[i], palette[i]);
			triangle(lower, pavilion[i], pavilion[next], palette[(i + 3) % 8]);
			triangle(pavilion[i], ring[i], pavilion[next], palette[(i + 4) % 8]);
			triangle(pavilion[next], ring[i], ring[next], palette[(i + 3) % 8]);
		}
		const crystal = new BufferGeometry();
		crystal.setAttribute("position", new Float32BufferAttribute(positions, 3));
		crystal.setAttribute("color", new Float32BufferAttribute(colors, 3));
		crystal.computeVertexNormals();
		return crystal;
	}, []);
	const edges = useMemo(() => new EdgesGeometry(geometry), [geometry]);
	useEffect(
		() => () => {
			geometry.dispose();
			edges.dispose();
		},
		[geometry, edges],
	);
	return (
		<group>
			<mesh geometry={geometry}>
				<meshPhysicalMaterial
					vertexColors
					metalness={0.08}
					roughness={0.16}
					flatShading
					clearcoat={0.75}
					clearcoatRoughness={0.12}
					transmission={0.22}
					thickness={25}
					ior={1.53}
					emissive="#53268a"
					emissiveIntensity={lit ? 0.29 : 0.07}
				/>
			</mesh>
			<lineSegments geometry={edges}>
				<lineBasicMaterial
					color="#d3b8fc"
					transparent
					opacity={lit ? 0.72 : 0.26}
				/>
			</lineSegments>
		</group>
	);
}

function Assembly({ host, quality, active, expanded, onReady }: SceneProps) {
	const group = useRef<Group>(null);
	const layers = useRef<(Group | null)[]>([]);
	const gem = useRef<Group>(null);
	const pointer = useScenePointer(host, quality === "high");
	const width = useThree((state) => state.size.width);
	useFrame(({ clock }) => {
		if (!group.current) return;
		const t = clock.elapsedTime;
		group.current.rotation.y +=
			(pointer.current.x * 0.105 - group.current.rotation.y) * 0.075;
		group.current.rotation.x +=
			(-pointer.current.y * 0.065 - group.current.rotation.x) * 0.075;
		for (let i = 0; i < hubLayers.length; i++) {
			const layer = layers.current[i];
			if (!layer) continue;
			const id = hubLayers[i].id;
			const offset = expanded ? (1.5 - i) * 4 : active === id ? 6 : 0;
			const target =
				200 - hubLayers[i].y + offset + Math.sin(t * 0.8 + i * 0.6) * 1.6;
			layer.position.y += (target - layer.position.y) * 0.12;
			const z = active === id ? 5 : 0;
			layer.position.z += (z - layer.position.z) * 0.12;
		}
		if (gem.current) gem.current.rotation.y = Math.sin(t * 0.33) * 0.06;
	});
	return (
		<group ref={group} scale={width / 440}>
			{/* A thin shared axis ties the four components together; the opaque
			    surfaces naturally occlude it. It is not a decorative background. */}
			<mesh position={[0, 14, -4]}>
				<cylinderGeometry args={[0.85, 0.85, 204, 12]} />
				<meshBasicMaterial color="#bc9bff" />
			</mesh>
			<mesh position={[0, 14, -4]}>
				<cylinderGeometry args={[2.4, 2.4, 204, 12]} />
				<meshBasicMaterial
					color="#9366e0"
					transparent
					opacity={0.19}
					depthWrite={false}
				/>
			</mesh>
			{hubLayers.map(({ id, y }, index) => (
				<group
					key={id}
					ref={(node) => {
						layers.current[index] = node;
					}}
					position={[0, 200 - y, 0]}
				>
					{id === "idea" ? (
						<group ref={gem}>
							<Crystal lit={active === id} />
						</group>
					) : (
						<group rotation={[-Math.PI * 0.365, 0, 0]}>
							<group rotation={[0, 0, Math.PI / 4]}>
								{id === "development" ? (
									<Frame lit={active === id} />
								) : id === "ai" ? (
									<Intelligence lit={active === id} />
								) : (
									<Foundation lit={active === id} />
								)}
							</group>
						</group>
					)}
				</group>
			))}
			<SceneLifecycle onReady={onReady} />
		</group>
	);
}

export default function HubScene(props: SceneProps) {
	const guard = useRendererGuard(props.onFailure);
	return (
		<Canvas
			onCreated={guard}
			style={{ pointerEvents: "none" }}
			orthographic
			camera={{ position: [0, 0, 500], zoom: 1, near: 0.1, far: 1000 }}
			frameloop="demand"
			dpr={[1, sceneDpr(props.quality)]}
			gl={{
				alpha: true,
				antialias: props.quality === "high",
				powerPreference: "low-power",
			}}
			fallback={null}
		>
			<Studio onFailure={props.onFailure} />
			<hemisphereLight args={["#d1d7fa", "#24233a", 0.45]} />
			<directionalLight
				position={[-160, 230, 200]}
				intensity={1.25}
				color="#e7eaff"
			/>
			<directionalLight
				position={[180, 30, 110]}
				intensity={0.65}
				color="#b698e7"
			/>
			<directionalLight
				position={[0, 140, -100]}
				intensity={1.1}
				color="#b5a4e8"
			/>
			<directionalLight
				position={[0, -80, 180]}
				intensity={0.48}
				color="#aaa3ce"
			/>
			<Assembly {...props} />
			<HubClock
				visible={props.visible}
				standard={props.quality === "standard"}
			/>
		</Canvas>
	);
}

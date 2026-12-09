import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import {
  CanvasTexture,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  Shape,
  SRGBColorSpace,
  Vector3,
} from "three";
import { rig } from "../../lib/store";
import { useMaterials } from "../materials";

/*
 * Table-top dioramas for the games that do not have a bespoke exhibit of their own.
 * Each one sits on a lacquered plinth (top at TOP) and plays a small loop.
 * The camera arrives from the -z side, so that is the front.
 */
const TOP = 0.8;
type V3 = [number, number, number];

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Elapsed seconds, frozen when the visitor prefers reduced motion. */
function useLoop(callback: (t: number) => void) {
  useFrame((state) => callback(rig.reducedMotion ? 1.3 : state.clock.elapsedTime));
}

function useCanvasTexture(draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, w: number, h: number) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    draw(canvas.getContext("2d")!, w, h);
    const t = new CanvasTexture(canvas);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [draw, w, h]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

function Box({ p, s, c, r = 0, shadow = true, rough = 0.7 }: { p: V3; s: V3; c: string; r?: number; shadow?: boolean; rough?: number }) {
  return (
    <mesh position={p} rotation-y={r} castShadow={shadow} receiveShadow>
      <boxGeometry args={s} />
      <meshStandardMaterial color={c} roughness={rough} />
    </mesh>
  );
}

function Ball({ p, r, c, rough = 0.5 }: { p: V3; r: number; c: string; rough?: number }) {
  return (
    <mesh position={p} castShadow>
      <sphereGeometry args={[r, 16, 12]} />
      <meshStandardMaterial color={c} roughness={rough} />
    </mesh>
  );
}

function Plinth({ w = 2.8, d = 1.7, children }: { w?: number; d?: number; children?: ReactNode }) {
  const m = useMaterials();
  return (
    <group>
      <RoundedBox args={[w, TOP, d]} radius={0.03} position={[0, TOP / 2, 0]} material={m.lacquer} castShadow receiveShadow />
      <mesh material={m.steel} position={[0, TOP - 0.02, -d / 2 - 0.004]}>
        <boxGeometry args={[w - 0.1, 0.02, 0.01]} />
      </mesh>
      <group position={[0, TOP, 0]}>{children}</group>
    </group>
  );
}

/** A little footballer or tennis player: legs, shorts, shirt, arms, head. About 0.3 m tall. */
function Figure({ shirt, shorts, socks, skin, stripe, scale = 1 }: { shirt: string; shorts: string; socks: string; skin: string; stripe?: string; scale?: number }) {
  return (
    <group scale={scale}>
      <Box p={[0.026, 0.055, 0]} s={[0.032, 0.11, 0.036]} c={socks} />
      <Box p={[-0.026, 0.055, 0]} s={[0.032, 0.11, 0.036]} c={socks} />
      <Box p={[0, 0.128, 0]} s={[0.09, 0.045, 0.054]} c={shorts} />
      <Box p={[0, 0.19, 0]} s={[0.094, 0.095, 0.056]} c={shirt} />
      {stripe ? <Box p={[0, 0.19, 0]} s={[0.032, 0.097, 0.058]} c={stripe} shadow={false} /> : null}
      <Box p={[0.064, 0.18, 0]} s={[0.026, 0.085, 0.03]} c={skin} />
      <Box p={[-0.064, 0.18, 0]} s={[0.026, 0.085, 0.03]} c={skin} />
      <Ball p={[0, 0.27, 0]} r={0.034} c={skin} rough={0.8} />
    </group>
  );
}

const SKINS = ["#f1c9a5", "#d49a6a", "#a5693f", "#6e4226", "#e0ac7e"];

/* ---------------------------------------------------------------- Matchnight */

const FOOT_PITCH = { hx: 1.25, hz: 0.75 };
function drawPitch(g: CanvasRenderingContext2D, w: number, h: number) {
  for (let i = 0; i < 12; i += 1) {
    g.fillStyle = i % 2 ? "#2f9a4a" : "#2a9044";
    g.fillRect((w / 12) * i, 0, w / 12 + 1, h);
  }
  g.strokeStyle = "rgba(244,248,255,0.92)";
  g.lineWidth = 5;
  const m = 18;
  g.strokeRect(m, m, w - m * 2, h - m * 2);
  g.beginPath();
  g.moveTo(w / 2, m); g.lineTo(w / 2, h - m);
  g.stroke();
  g.beginPath(); g.arc(w / 2, h / 2, h * 0.15, 0, Math.PI * 2); g.stroke();
  for (const side of [0, 1]) {
    const x = side ? w - m : m, dir = side ? -1 : 1;
    g.strokeRect(Math.min(x, x + dir * w * 0.14), h * 0.22, w * 0.14, h * 0.56);
    g.strokeRect(Math.min(x, x + dir * w * 0.05), h * 0.37, w * 0.05, h * 0.26);
  }
}
function Goal({ x }: { x: number }) {
  const s = Math.sign(x);
  return (
    <group position={[x, 0, 0]}>
      <Box p={[0, 0.07, -0.13]} s={[0.012, 0.14, 0.012]} c="#ffffff" rough={0.3} />
      <Box p={[0, 0.07, 0.13]} s={[0.012, 0.14, 0.012]} c="#ffffff" rough={0.3} />
      <Box p={[0, 0.14, 0]} s={[0.012, 0.012, 0.272]} c="#ffffff" rough={0.3} />
      <mesh position={[s * 0.05, 0.07, 0]} rotation-y={Math.PI / 2}>
        <planeGeometry args={[0.26, 0.14]} />
        <meshBasicMaterial color="#e8eeff" transparent opacity={0.35} side={DoubleSide} />
      </mesh>
    </group>
  );
}
// Where the players stand and the order the ball moves between them (Barça pass it around, then shoot).
const FOOT_TEAM: { p: [number, number]; home: boolean }[] = [
  { p: [-0.75, 0.28], home: true },
  { p: [-0.3, -0.36], home: true },
  { p: [0.15, 0.3], home: true },
  { p: [0.55, -0.2], home: true },
  { p: [0.9, 0.18], home: true },
  { p: [-0.45, 0.05], home: false },
  { p: [0.05, -0.05], home: false },
  { p: [0.4, 0.45], home: false },
  { p: [0.8, -0.42], home: false },
  { p: [1.1, 0.02], home: false },
];
const PASSES = [0, 1, 2, 3, 4];

export function MatchnightDiorama() {
  const texture = useCanvasTexture(drawPitch, 1024, 614);
  const ball = useRef<Mesh>(null);
  const players = useRef<(Group | null)[]>([]);
  useLoop((t) => {
    // Five passes then a shot into the far goal, on a 7 s loop.
    const loop = t % 7;
    const leg = Math.min(PASSES.length, Math.floor(loop / 1.2));
    const u = Math.min(1, (loop % 1.2) / 0.9);
    const from = FOOT_TEAM[PASSES[Math.min(leg, PASSES.length - 1)]].p;
    const to: [number, number] = leg < PASSES.length - 1 ? FOOT_TEAM[PASSES[leg + 1]].p : [FOOT_PITCH.hx + 0.04, 0.05];
    const k = leg >= PASSES.length ? 1 : u;
    const lofted = leg === 2;
    if (ball.current) {
      ball.current.position.set(
        from[0] + (to[0] - from[0]) * k,
        0.022 + (lofted ? Math.sin(Math.PI * k) * 0.22 : 0),
        from[1] + (to[1] - from[1]) * k,
      );
      ball.current.rotation.z -= 0.2;
    }
    players.current.forEach((g, i) => {
      if (!g) return;
      const pl = FOOT_TEAM[i];
      const b = ball.current?.position;
      if (b) g.rotation.y = Math.atan2(b.x - g.position.x, b.z - g.position.z);
      g.position.y = Math.abs(Math.sin(t * 6 + i)) * 0.012;
      g.position.x = pl.p[0] + Math.sin(t * 0.8 + i * 1.7) * 0.05;
      g.position.z = pl.p[1] + Math.cos(t * 0.7 + i) * 0.04;
    });
  });
  return (
    <Plinth>
      <mesh position={[0, 0.012, 0]} receiveShadow>
        <boxGeometry args={[FOOT_PITCH.hx * 2 + 0.1, 0.024, FOOT_PITCH.hz * 2 + 0.06]} />
        <meshStandardMaterial map={texture} roughness={0.9} />
      </mesh>
      <group position={[0, 0.024, 0]}>
        <Goal x={-FOOT_PITCH.hx + 0.02} />
        <Goal x={FOOT_PITCH.hx - 0.02} />
        {FOOT_TEAM.map((pl, i) => (
          <group key={i} ref={(g) => { players.current[i] = g; }} position={[pl.p[0], 0, pl.p[1]]}>
            {pl.home ? (
              <Figure shirt="#174d9c" stripe="#a3123a" shorts="#174d9c" socks="#a3123a" skin={SKINS[i % 5]} />
            ) : (
              <Figure shirt="#f4f4f0" shorts="#f4f4f0" socks="#f4f4f0" skin={SKINS[(i + 2) % 5]} />
            )}
          </group>
        ))}
        <mesh ref={ball} castShadow>
          <sphereGeometry args={[0.022, 16, 12]} />
          <meshStandardMaterial color="#ffffff" roughness={0.4} />
        </mesh>
      </group>
    </Plinth>
  );
}

/* --------------------------------------------------------------- Deuce Court */

function drawCourt(g: CanvasRenderingContext2D, w: number, h: number) {
  g.fillStyle = "#1ea38c";
  g.fillRect(0, 0, w, h);
  const cx = w * 0.09, cy = h * 0.14, cw = w * 0.82, ch = h * 0.72;
  g.fillStyle = "#4652d4";
  g.fillRect(cx, cy, cw, ch);
  g.strokeStyle = "#f4f7ff";
  g.lineWidth = 5;
  g.strokeRect(cx, cy, cw, ch);
  const inset = ch * 0.125;
  g.beginPath();
  g.moveTo(cx, cy + inset); g.lineTo(cx + cw, cy + inset);
  g.moveTo(cx, cy + ch - inset); g.lineTo(cx + cw, cy + ch - inset);
  for (const f of [0.27, 0.73]) { g.moveTo(cx + cw * f, cy + inset); g.lineTo(cx + cw * f, cy + ch - inset); }
  g.moveTo(cx + cw * 0.27, cy + ch / 2); g.lineTo(cx + cw * 0.73, cy + ch / 2);
  g.stroke();
}

export function DeuceCourtDiorama() {
  const texture = useCanvasTexture(drawCourt, 1024, 614);
  const ball = useRef<Mesh>(null);
  const a = useRef<Group>(null);
  const b = useRef<Group>(null);
  useLoop((t) => {
    // A rally: each shot crosses the net in 1.1 s and bounces once on the far side.
    const T = 1.1, shot = Math.floor(t / T), u = (t % T) / T;
    const dir = shot % 2 ? -1 : 1;
    const zA = Math.sin(shot * 1.9) * 0.3, zB = Math.sin((shot + 1) * 1.9) * 0.3;
    const x0 = -0.95 * dir, x1 = 0.95 * dir;
    const z0 = dir > 0 ? zA : zB, z1 = dir > 0 ? zB : zA;
    const bounce = 0.68;
    let y: number;
    if (u < bounce) { const k = u / bounce; y = 0.16 + Math.sin(Math.PI * k) * 0.22 - k * 0.15; }
    else { const k = (u - bounce) / (1 - bounce); y = 0.015 + Math.sin(Math.PI * k) * 0.15; }
    if (ball.current) ball.current.position.set(x0 + (x1 - x0) * u, Math.max(0.015, y), z0 + (z1 - z0) * u);
    if (a.current) { a.current.position.z = zA * 0.9 + 0.06; a.current.position.y = Math.abs(Math.sin(t * 7)) * 0.01; a.current.rotation.y = Math.PI / 2 + (dir > 0 && u < 0.15 ? -0.6 : 0.2); }
    if (b.current) { b.current.position.z = zB * 0.9 - 0.06; b.current.position.y = Math.abs(Math.sin(t * 7 + 1)) * 0.01; b.current.rotation.y = -Math.PI / 2 + (dir < 0 && u < 0.15 ? -0.6 : 0.2); }
  });
  return (
    <Plinth>
      <mesh position={[0, 0.012, 0]} receiveShadow>
        <boxGeometry args={[2.6, 0.024, 1.56]} />
        <meshStandardMaterial map={texture} roughness={0.85} />
      </mesh>
      <group position={[0, 0.024, 0]}>
        {/* Net and posts across the middle of the court. */}
        <Box p={[0, 0.055, -0.62]} s={[0.02, 0.11, 0.02]} c="#2a3570" />
        <Box p={[0, 0.055, 0.62]} s={[0.02, 0.11, 0.02]} c="#2a3570" />
        <mesh position={[0, 0.05, 0]} rotation-y={Math.PI / 2}>
          <planeGeometry args={[1.22, 0.1]} />
          <meshBasicMaterial color="#0b1030" transparent opacity={0.55} side={DoubleSide} />
        </mesh>
        <Box p={[0, 0.103, 0]} s={[0.012, 0.012, 1.22]} c="#ffffff" shadow={false} />
        <group ref={a} position={[-1.02, 0, 0]}>
          <Figure shirt="#ff6a3d" shorts="#16205a" socks="#ffffff" skin={SKINS[1]} scale={1.1} />
          <Box p={[0.06, 0.24, 0.09]} s={[0.012, 0.012, 0.13]} c="#c8f031" />
        </group>
        <group ref={b} position={[1.02, 0, 0]}>
          <Figure shirt="#2fd1c4" shorts="#ffffff" socks="#ffffff" skin={SKINS[3]} scale={1.1} />
          <Box p={[0.06, 0.24, 0.09]} s={[0.012, 0.012, 0.13]} c="#ff4d8d" />
        </group>
        <mesh ref={ball} castShadow>
          <sphereGeometry args={[0.018, 14, 10]} />
          <meshStandardMaterial color="#dcf53a" emissive="#5a6b00" roughness={0.6} />
        </mesh>
      </group>
    </Plinth>
  );
}

/* ---------------------------------------------------------------- Card Night */

function drawCard(rank: string, suit: string, red: boolean) {
  return (g: CanvasRenderingContext2D, w: number, h: number) => {
    g.fillStyle = "#fbfaf5";
    g.fillRect(0, 0, w, h);
    g.fillStyle = red ? "#d1213a" : "#17181f";
    g.font = `800 ${h * 0.3}px sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(rank, w / 2, h * 0.33);
    g.font = `${h * 0.36}px sans-serif`;
    g.fillText(suit, w / 2, h * 0.7);
  };
}
const HAND = [
  { rank: "A", suit: "♠", red: false },
  { rank: "K", suit: "♥", red: true },
  { rank: "Q", suit: "♥", red: true },
  { rank: "J", suit: "♣", red: false },
  { rank: "10", suit: "♦", red: true },
] as const;
const DRAWERS = HAND.map((card) => drawCard(card.rank, card.suit, card.red));

function Card({ index, flip }: { index: number; flip?: (g: Group) => void }) {
  const texture = useCanvasTexture(DRAWERS[index], 128, 180);
  const ref = useRef<Group>(null);
  useFrame(() => { if (ref.current && flip) flip(ref.current); });
  return (
    <group ref={ref}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.2, 0.006, 0.28]} />
        <meshStandardMaterial color="#1f3c8f" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.0035, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[0.192, 0.272]} />
        <meshStandardMaterial map={texture} roughness={0.5} />
      </mesh>
    </group>
  );
}
function ChipStack({ p, colors, n }: { p: [number, number]; colors: string[]; n: number }) {
  return (
    <group position={[p[0], 0, p[1]]}>
      {Array.from({ length: n }, (_, i) => (
        <mesh key={i} position={[(i % 3) * 0.003, 0.009 + i * 0.018, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.06, 0.017, 24]} />
          <meshStandardMaterial color={colors[i % colors.length]} roughness={0.45} />
        </mesh>
      ))}
    </group>
  );
}

export function CardNightDiorama() {
  const m = useMaterials();
  const timeRef = useRef(0);
  useLoop((t) => { timeRef.current = t; });
  // The river card turns over every few seconds.
  const flipRiver = (g: Group) => {
    const t = timeRef.current % 6;
    const u = t < 3 ? 0 : t < 3.6 ? (t - 3) / 0.6 : t < 5.4 ? 1 : 1 - (t - 5.4) / 0.6;
    g.rotation.z = Math.PI * (1 - u);
    g.position.y = 0.012 + Math.sin(Math.PI * u) * 0.1;
  };
  return (
    <Plinth>
      {/* Oval table: walnut rail around green felt. */}
      <mesh material={m.walnut} position={[0, 0.03, 0]} scale={[1, 1, 0.58]} castShadow receiveShadow>
        <cylinderGeometry args={[1.25, 1.25, 0.06, 64]} />
      </mesh>
      <mesh position={[0, 0.062, 0]} scale={[1, 1, 0.58]} receiveShadow>
        <cylinderGeometry args={[1.12, 1.12, 0.008, 64]} />
        <meshStandardMaterial color="#0f6b3e" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.067, 0]} rotation-x={-Math.PI / 2} scale={[1, 0.58, 1]}>
        <ringGeometry args={[0.78, 0.8, 64]} />
        <meshBasicMaterial color="#e2b866" />
      </mesh>
      <group position={[0, 0.068, 0]}>
        {[0, 1, 2, 3].map((i) => (
          <group key={i} position={[-0.5 + i * 0.235, 0.004, 0.02]}>
            <Card index={i} />
          </group>
        ))}
        <group position={[0.44, 0.012, 0.02]}>
          <Card index={4} flip={flipRiver} />
        </group>
        <group position={[-0.14, 0.006, -0.42]} rotation-y={0.2}>
          <Card index={0} />
        </group>
        <group position={[0.1, 0.012, -0.4]} rotation-y={-0.15}>
          <Card index={1} />
        </group>
        <ChipStack p={[0.62, -0.3]} colors={["#d1213a", "#f4f4f0"]} n={9} />
        <ChipStack p={[0.76, -0.18]} colors={["#17181f", "#c8f031"]} n={6} />
        <ChipStack p={[-0.66, -0.26]} colors={["#2f6bff", "#f4f4f0"]} n={7} />
        <ChipStack p={[-0.78, -0.12]} colors={["#17181f", "#f4f4f0"]} n={4} />
        <ChipStack p={[-0.04, 0.36]} colors={["#d1213a", "#17181f", "#2f6bff"]} n={12} />
        <ChipStack p={[0.1, 0.38]} colors={["#c8f031", "#d1213a"]} n={8} />
        <mesh position={[0.4, 0.012, -0.36]} castShadow>
          <cylinderGeometry args={[0.07, 0.07, 0.022, 24]} />
          <meshStandardMaterial color="#fbfaf5" roughness={0.4} />
        </mesh>
      </group>
    </Plinth>
  );
}

/* ----------------------------------------------------------------- Ridgeline */

export function RidgelineDiorama() {
  const flags = useRef<Group>(null);
  const water = useRef<Mesh>(null);
  const town = useMemo(() => {
    const rand = seeded(41);
    const walls = ["#e8dcc4", "#d9a46c", "#c95f3c", "#7fa7c9", "#f0e6d2", "#b9c98a", "#d47b5a"];
    const roofs = ["#6b2f24", "#3b4a5c", "#8c3b2c", "#2d3b2f"];
    const houses: { p: V3; s: V3; wall: string; roof: string }[] = [];
    // Five terraces climb from the river at the front (-z) to the ridge at the back.
    for (let row = 0; row < 5; row += 1) {
      const z = -0.38 + row * 0.2;
      const y = 0.06 + row * 0.13;
      for (let x = -1.05; x < 1.05; x += 0.2 + rand() * 0.12) {
        if (rand() < 0.2) continue;
        const w = 0.12 + rand() * 0.07, h = 0.1 + rand() * 0.12;
        houses.push({ p: [x, y + h / 2, z], s: [w, h, 0.12], wall: walls[Math.floor(rand() * walls.length)], roof: roofs[Math.floor(rand() * roofs.length)] });
      }
    }
    return houses;
  }, []);
  useLoop((t) => {
    flags.current?.children.forEach((flag, i) => { flag.rotation.x = Math.sin(t * 4 + i * 0.7) * 0.35; });
    if (water.current) water.current.position.y = 0.012 + Math.sin(t * 1.5) * 0.002;
  });
  const flagColors = ["#2f6bff", "#f4f4f0", "#d1213a", "#1f9e5a", "#ffd23f"];
  return (
    <Plinth>
      {/* River along the front, ghat steps, then terraces up the hill. */}
      <mesh ref={water} position={[0, 0.012, -0.68]} receiveShadow>
        <boxGeometry args={[2.7, 0.02, 0.3]} />
        <meshStandardMaterial color="#3f8fb5" roughness={0.15} metalness={0.2} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <Box key={i} p={[0, 0.02 + i * 0.02, -0.5 + i * 0.03]} s={[2.7, 0.04 + i * 0.04, 0.06]} c="#c9b79a" />
      ))}
      {[0, 1, 2, 3, 4].map((row) => (
        <Box key={row} p={[0, (0.06 + row * 0.13) / 2, -0.38 + row * 0.2 + 0.02]} s={[2.7, 0.06 + row * 0.13, 0.22]} c={row % 2 ? "#5e7b3b" : "#6d8a45"} />
      ))}
      {town.map((h, i) => (
        <group key={i}>
          <Box p={h.p} s={h.s} c={h.wall} />
          <mesh position={[h.p[0], h.p[1] + h.s[1] / 2 + 0.035, h.p[2]]} rotation-y={Math.PI / 4} castShadow>
            <coneGeometry args={[Math.max(h.s[0], h.s[2]) * 0.78, 0.07, 4]} />
            <meshStandardMaterial color={h.roof} roughness={0.8} />
          </mesh>
          <Box p={[h.p[0], h.p[1], h.p[2] - h.s[2] / 2 - 0.002]} s={[h.s[0] * 0.3, h.s[1] * 0.35, 0.004]} c="#2b2723" shadow={false} />
        </group>
      ))}
      {/* Himalayan peaks behind the town. */}
      {[[-0.8, 0.55, 0.55], [0.05, 0.75, 0.62], [0.85, 0.6, 0.5]].map(([x, h, r], i) => (
        <group key={i} position={[x, 0.7 + h / 2, 0.62]}>
          <mesh castShadow>
            <coneGeometry args={[r, h, 6]} />
            <meshStandardMaterial color="#5d6b80" roughness={0.9} flatShading />
          </mesh>
          <mesh position={[0, h * 0.32, 0]}>
            <coneGeometry args={[r * 0.36, h * 0.36, 6]} />
            <meshStandardMaterial color="#f4f7ff" roughness={0.6} flatShading />
          </mesh>
        </group>
      ))}
      {/* Prayer flags strung over the ghats. */}
      <Box p={[-1.15, 0.3, -0.45]} s={[0.015, 0.6, 0.015]} c="#5a4632" />
      <Box p={[1.15, 0.3, -0.45]} s={[0.015, 0.6, 0.015]} c="#5a4632" />
      <group ref={flags}>
        {Array.from({ length: 19 }, (_, i) => {
          const x = -1.08 + i * 0.12;
          const sag = 0.58 - Math.sin((Math.PI * (i + 0.5)) / 19) * 0.12;
          return (
            <mesh key={i} position={[x, sag, -0.45]}>
              <boxGeometry args={[0.07, 0.07, 0.004]} />
              <meshStandardMaterial color={flagColors[i % 5]} roughness={0.8} side={DoubleSide} />
            </mesh>
          );
        })}
      </group>
    </Plinth>
  );
}

/* -------------------------------------------------------------- Silent Orbit */

export function SilentOrbitDiorama() {
  const drone = useRef<Group>(null);
  const prop = useRef<Mesh>(null);
  const beam = useRef<Group>(null);
  const target = useRef<Mesh>(null);
  const work = useMemo(() => ({ v: new Vector3(), beam: new MeshBasicMaterial({ color: "#d9ffd0", transparent: true, opacity: 0.16, depthWrite: false }) }), []);
  useEffect(() => () => work.beam.dispose(), [work]);
  const blocks = useMemo(() => {
    const rand = seeded(7);
    const out: { p: V3; s: V3; c: string }[] = [];
    for (let gx = -4; gx <= 4; gx += 1) {
      for (let gz = -2; gz <= 2; gz += 1) {
        if (rand() < 0.25 || (gx === 1 && gz === 0)) continue;
        const h = 0.04 + rand() * 0.1;
        out.push({ p: [gx * 0.27 + (rand() - 0.5) * 0.04, h / 2, gz * 0.27], s: [0.17, h, 0.17], c: ["#c9b79a", "#b7a688", "#d8c7a8", "#a8977c"][Math.floor(rand() * 4)] });
      }
    }
    return out;
  }, []);
  useLoop((t) => {
    const a = t * 0.42, R = 0.85;
    if (drone.current) {
      drone.current.position.set(Math.cos(a) * R, 1.5 + Math.sin(t * 0.7) * 0.05, Math.sin(a) * R);
      // Nose along the direction of travel, banked into the turn.
      drone.current.rotation.set(0, -a - Math.PI / 2, 0);
      drone.current.rotateX(-0.32);
    }
    if (prop.current) prop.current.rotation.x = t * 40;
    if (beam.current && drone.current && target.current) {
      beam.current.position.copy(drone.current.position).add(work.v.set(0, -0.08, 0));
      const tw = target.current.getWorldPosition(work.v);
      beam.current.lookAt(tw);
      beam.current.scale.z = beam.current.position.distanceTo(target.current.position);
    }
    if (target.current) (target.current.material as MeshBasicMaterial).opacity = 0.55 + Math.sin(t * 6) * 0.3;
  });
  return (
    <Plinth>
      <Box p={[0, 0.006, 0]} s={[2.7, 0.012, 1.6]} c="#8d8068" />
      {[-0.68, -0.4, 0.14, 0.41].map((z) => (
        <Box key={z} p={[0, 0.014, z + 0.135]} s={[2.7, 0.004, 0.06]} c="#4a4136" shadow={false} />
      ))}
      {blocks.map((b, i) => (
        <Box key={i} p={[b.p[0], b.p[1] + 0.012, b.p[2]]} s={b.s} c={b.c} />
      ))}
      {/* The marked house the drone is circling. */}
      <Box p={[0.27, 0.07, 0]} s={[0.18, 0.12, 0.18]} c="#e8dcc4" />
      <mesh ref={target} position={[0.27, 0.135, 0]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.13, 0.16, 40]} />
        <meshBasicMaterial color="#ff4d4d" transparent opacity={0.8} />
      </mesh>
      {/* MQ-9 style drone: long straight wings, V tail, pusher prop, sensor ball. About 2.2 m across. */}
      <group ref={drone} scale={1.38}>
        <group rotation-y={Math.PI / 2}>
          <mesh castShadow rotation-x={Math.PI / 2}>
            <capsuleGeometry args={[0.07, 0.7, 6, 16]} />
            <meshStandardMaterial color="#c3c8cf" roughness={0.45} metalness={0.3} />
          </mesh>
          <Box p={[0, 0.03, 0.02]} s={[1.6, 0.018, 0.15]} c="#b5bbc3" rough={0.45} />
          <Box p={[0.78, 0.03, 0.02]} s={[0.04, 0.025, 0.155]} c="#e5334f" shadow={false} />
          <Box p={[-0.78, 0.03, 0.02]} s={[0.04, 0.025, 0.155]} c="#3ee06b" shadow={false} />
          <group position={[0, 0.03, -0.38]}>
            <mesh rotation-z={0.6} position={[0.07, 0.05, 0]} castShadow>
              <boxGeometry args={[0.2, 0.014, 0.1]} />
              <meshStandardMaterial color="#b5bbc3" roughness={0.45} />
            </mesh>
            <mesh rotation-z={-0.6} position={[-0.07, 0.05, 0]} castShadow>
              <boxGeometry args={[0.2, 0.014, 0.1]} />
              <meshStandardMaterial color="#b5bbc3" roughness={0.45} />
            </mesh>
          </group>
          <mesh ref={prop} position={[0, 0, -0.47]}>
            <boxGeometry args={[0.01, 0.26, 0.02]} />
            <meshStandardMaterial color="#2b2f38" />
          </mesh>
          <Ball p={[0, -0.08, 0.3]} r={0.045} c="#20242c" rough={0.2} />
        </group>
      </group>
      {/* Sensor beam from the drone down to the marked house. */}
      <group ref={beam}>
        <mesh material={work.beam} position={[0, 0, 0.5]} rotation-x={-Math.PI / 2}>
          <coneGeometry args={[0.1, 1, 16, 1, true]} />
        </mesh>
      </group>
    </Plinth>
  );
}

/* -------------------------------------------------------------- Volley Tanks */

const HILL_X = [-1.35, -1.05, -0.8, -0.5, -0.25, 0, 0.25, 0.5, 0.8, 1.05, 1.35];
const HILL_Y = [0.1, 0.36, 0.5, 0.36, 0.2, 0.12, 0.24, 0.44, 0.56, 0.38, 0.12];
function hillAt(x: number) {
  for (let i = 0; i < HILL_X.length - 1; i += 1) {
    if (x <= HILL_X[i + 1]) {
      const k = (x - HILL_X[i]) / (HILL_X[i + 1] - HILL_X[i]);
      return HILL_Y[i] + (HILL_Y[i + 1] - HILL_Y[i]) * (k * k * (3 - 2 * k));
    }
  }
  return HILL_Y[HILL_Y.length - 1];
}
function Tank({ x, color, facing }: { x: number; color: string; facing: 1 | -1 }) {
  const y = hillAt(x);
  return (
    <group position={[x, y - 0.01, 0]} scale={[facing * 1.8, 1.8, 1.8]}>
      <Box p={[0, 0.03, 0]} s={[0.22, 0.05, 0.14]} c="#2b2f38" />
      <Box p={[0, 0.07, 0]} s={[0.2, 0.05, 0.13]} c={color} />
      <mesh position={[0.01, 0.11, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.055, 0.04, 16]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      <mesh position={[0.1, 0.15, 0]} rotation-z={-0.75} castShadow>
        <cylinderGeometry args={[0.009, 0.009, 0.16, 10]} />
        <meshStandardMaterial color="#2b2f38" />
      </mesh>
    </group>
  );
}

export function VolleyTanksDiorama() {
  const shell = useRef<Mesh>(null);
  const blast = useRef<Mesh>(null);
  const trail = useRef<Group>(null);
  const terrain = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(HILL_X[0], 0);
    for (let x = HILL_X[0]; x <= HILL_X[HILL_X.length - 1] + 1e-6; x += 0.05) shape.lineTo(x, hillAt(x));
    shape.lineTo(HILL_X[HILL_X.length - 1], 0);
    shape.lineTo(HILL_X[0], 0);
    const geometry = new ExtrudeGeometry(shape, { depth: 1.5, bevelEnabled: false });
    geometry.translate(0, 0, -0.75);
    // A grass skin over the dirt: a thin band that follows the top of the hills.
    const band = new Shape();
    const xs: number[] = [];
    for (let x = HILL_X[0]; x <= HILL_X[HILL_X.length - 1] + 1e-6; x += 0.05) xs.push(x);
    band.moveTo(xs[0], hillAt(xs[0]) + 0.004);
    for (const x of xs) band.lineTo(x, hillAt(x) + 0.004);
    for (const x of [...xs].reverse()) band.lineTo(x, hillAt(x) - 0.05);
    const grass = new ExtrudeGeometry(band, { depth: 1.51, bevelEnabled: false });
    grass.translate(0, 0, -0.755);
    return { geometry, grass };
  }, []);
  useEffect(() => () => { terrain.geometry.dispose(); terrain.grass.dispose(); }, [terrain]);
  useLoop((t) => {
    // Volleys alternate: left tank fires right, then right fires left, every 2.4 s.
    const T = 2.4, n = Math.floor(t / T), u = (t % T) / T;
    const dir = n % 2 ? -1 : 1;
    const x0 = -0.95 * dir + 0.12 * dir, x1 = 0.95 * dir - 0.12 * dir;
    const y0 = hillAt(x0) + 0.3, y1 = hillAt(x1) + 0.08;
    const flight = Math.min(1, u / 0.7);
    const px = x0 + (x1 - x0) * flight;
    const py = y0 + (y1 - y0) * flight + Math.sin(Math.PI * flight) * 0.85;
    if (shell.current) {
      shell.current.visible = u < 0.7;
      shell.current.position.set(px, py, 0);
    }
    trail.current?.children.forEach((dot, i) => {
      const f = Math.max(0, flight - (i + 1) * 0.04);
      dot.position.set(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f + Math.sin(Math.PI * f) * 0.85, 0);
      dot.visible = u < 0.7 && f > 0;
    });
    if (blast.current) {
      const b = (u - 0.7) / 0.3;
      blast.current.visible = b > 0 && b < 1;
      blast.current.position.set(x1, y1, 0);
      blast.current.scale.setScalar(0.03 + b * 0.12);
      (blast.current.material as MeshBasicMaterial).opacity = Math.max(0, 1 - b);
    }
  });
  return (
    <Plinth>
      <mesh geometry={terrain.geometry} castShadow receiveShadow>
        <meshStandardMaterial color="#7a5233" roughness={0.95} flatShading />
      </mesh>
      <mesh geometry={terrain.grass} castShadow receiveShadow>
        <meshStandardMaterial color="#4f8f3a" roughness={0.9} flatShading />
      </mesh>
      {[-1.2, -0.62, -0.3, 0.3, 0.62, 1.2].map((x, i) => (
        <group key={x} position={[x, hillAt(x), i % 2 ? 0.45 : -0.4]}>
          <Box p={[0, 0.04, 0]} s={[0.02, 0.08, 0.02]} c="#5a4632" />
          <mesh position={[0, 0.13, 0]} castShadow>
            <coneGeometry args={[0.07, 0.16, 7]} />
            <meshStandardMaterial color="#2f6b3a" roughness={0.9} flatShading />
          </mesh>
        </group>
      ))}
      <Tank x={-0.95} color="#e5334f" facing={1} />
      <Tank x={0.95} color="#2f8bff" facing={-1} />
      <mesh ref={shell} castShadow>
        <sphereGeometry args={[0.03, 12, 10]} />
        <meshStandardMaterial color="#ffd23f" emissive="#ff8c00" emissiveIntensity={0.8} />
      </mesh>
      <group ref={trail}>
        {Array.from({ length: 6 }, (_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.014 - i * 0.0018, 8, 6]} />
            <meshBasicMaterial color="#ffd9a0" transparent opacity={0.6 - i * 0.08} />
          </mesh>
        ))}
      </group>
      <mesh ref={blast}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshBasicMaterial color="#ff8c3d" transparent opacity={0.8} depthWrite={false} />
      </mesh>
    </Plinth>
  );
}

/** The diorama for a project id, or null when the project has none. */
export function Diorama({ id }: { id: string }) {
  switch (id) {
    case "matchnight":
      return <MatchnightDiorama />;
    case "deuce-court":
      return <DeuceCourtDiorama />;
    case "casino-game":
      return <CardNightDiorama />;
    case "ridgeline":
      return <RidgelineDiorama />;
    case "silent-orbit":
      return <SilentOrbitDiorama />;
    case "volley-tanks":
      return <VolleyTanksDiorama />;
    default:
      return null;
  }
}

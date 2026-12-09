import { CanvasTexture, LinearFilter, SRGBColorSpace } from "three";
import type { Project } from "../../data/profile";
import { seeded } from "../textures";

/*
 * Title screens for projects shown on an LED screen. Ridgeline gets its own
 * art, drawn from the game's loading screen: a pale Himalayan sky, snow on the
 * ridges, strings of prayer flags and Tirthkot's houses stacked up the hill.
 */
const FONT = '"Barlow Condensed", "Arial Narrow", Arial, sans-serif';
const FLAGS = ["#f4f1e6", "#d8312a", "#2f8f4a", "#e9b62e", "#2c58b8"];

function ridgeline(g: CanvasRenderingContext2D, w: number, h: number) {
  const rand = seeded(73);
  const sky = g.createLinearGradient(0, 0, 0, h * 0.6);
  sky.addColorStop(0, "#5f86c4");
  sky.addColorStop(1, "#c9d8ec");
  g.fillStyle = sky;
  g.fillRect(0, 0, w, h);
  // Soft clouds.
  for (let i = 0; i < 38; i += 1) {
    g.fillStyle = `rgba(255,255,255,${0.25 + rand() * 0.35})`;
    g.beginPath();
    g.ellipse(rand() * w, rand() * h * 0.35, 40 + rand() * 120, 14 + rand() * 30, 0, 0, Math.PI * 2);
    g.fill();
  }
  // Ridges, back to front, the far ones capped with snow.
  const ridge = (base: number, amp: number, colour: string, snow: boolean, seed: number) => {
    const r = seeded(seed);
    const phase = r() * 6;
    const points: [number, number][] = [];
    for (let x = 0; x <= w; x += 8) points.push([x, base - amp * (0.6 * Math.sin(x / w * 5 + phase) + 0.4 * Math.sin(x / w * 13 + phase * 2))]);
    g.fillStyle = colour;
    g.beginPath();
    g.moveTo(0, h);
    points.forEach(([x, y]) => g.lineTo(x, y));
    g.lineTo(w, h);
    g.fill();
    if (snow) {
      g.fillStyle = "rgba(250,252,255,0.92)";
      g.beginPath();
      points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      for (let i = points.length - 1; i >= 0; i -= 1) g.lineTo(points[i][0], points[i][1] + 16 + Math.sin(i) * 6);
      g.fill();
    }
  };
  ridge(h * 0.42, h * 0.08, "#8796b8", true, 1);
  ridge(h * 0.52, h * 0.06, "#6e7f9f", true, 2);
  ridge(h * 0.66, h * 0.05, "#3e5a45", false, 3);
  // Pines on the near slope.
  for (let i = 0; i < 70; i += 1) {
    const x = rand() * w;
    const y = h * (0.6 + rand() * 0.1);
    const s = 10 + rand() * 16;
    g.fillStyle = rand() > 0.5 ? "#2c4535" : "#35523c";
    g.beginPath();
    g.moveTo(x, y - s * 2);
    g.lineTo(x + s * 0.6, y);
    g.lineTo(x - s * 0.6, y);
    g.fill();
  }
  // The town: rows of small houses climbing the hill.
  const houses = ["#b8584a", "#c9a24b", "#8aa36a", "#a67a9f", "#6f8fb5", "#d9d1c0", "#9a6b45"];
  for (let row = 0; row < 6; row += 1) {
    const y = h * (0.66 + row * 0.055);
    for (let x = w * 0.1 - row * 20; x < w * 0.92; x += 34 + rand() * 18) {
      const hw = 26 + rand() * 12;
      const hh = 18 + rand() * 8;
      g.fillStyle = houses[Math.floor(rand() * houses.length)];
      g.fillRect(x, y - hh, hw, hh);
      g.fillStyle = "#5b3a30";
      g.fillRect(x - 2, y - hh - 4, hw + 4, 5);
      g.fillStyle = "rgba(30,30,40,0.55)";
      g.fillRect(x + hw * 0.2, y - hh * 0.65, hw * 0.22, hh * 0.35);
      g.fillRect(x + hw * 0.58, y - hh * 0.65, hw * 0.22, hh * 0.35);
    }
  }
  // Prayer flags strung across the sky.
  const string = (x0: number, y0: number, x1: number, y1: number, sag: number) => {
    g.strokeStyle = "rgba(40,40,40,0.6)";
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(x0, y0);
    g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag, x1, y1);
    g.stroke();
    for (let t = 0.02, i = 0; t < 0.98; t += 0.028, i += 1) {
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * ((y0 + y1) / 2 + sag) + t * t * y1;
      g.fillStyle = FLAGS[i % FLAGS.length];
      g.fillRect(x - 8, y, 16, 20);
    }
  };
  string(-20, h * 0.12, w * 0.62, h * 0.2, h * 0.05);
  string(w * 0.38, h * 0.05, w + 20, h * 0.15, h * 0.06);
  // Title block.
  const shade = g.createLinearGradient(0, h * 0.55, 0, h);
  shade.addColorStop(0, "rgba(10,14,20,0)");
  shade.addColorStop(1, "rgba(10,14,20,0.85)");
  g.fillStyle = shade;
  g.fillRect(0, h * 0.55, w, h * 0.45);
  g.fillStyle = "#e9b62e";
  g.fillRect(48, h * 0.7, 40, 5);
  g.font = `700 ${h * 0.045}px ${FONT}`;
  (g as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = "6px";
  g.fillText("RIDGELINE · TEAM DEATHMATCH", 102, h * 0.718);
  (g as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = "0px";
  g.fillStyle = "#f6f0e2";
  g.font = `800 ${h * 0.2}px ${FONT}`;
  g.fillText("Tirthkot", 44, h * 0.9);
  g.font = `500 ${h * 0.04}px ${FONT}`;
  g.fillStyle = "#e6e0d2";
  g.fillText("A hill town stacked above the river ghats", 50, h * 0.96);
}

function totalFootball(g: CanvasRenderingContext2D, w: number, h: number) {
  const rand = seeded(19);
  // Evening sky over the far stand.
  const sky = g.createLinearGradient(0, 0, 0, h * 0.42);
  sky.addColorStop(0, "#2f4f8f");
  sky.addColorStop(0.6, "#d98b52");
  sky.addColorStop(1, "#f3c07a");
  g.fillStyle = sky;
  g.fillRect(0, 0, w, h);
  // Stand and crowd.
  g.fillStyle = "#1d2433";
  g.fillRect(0, h * 0.2, w, h * 0.24);
  const crowd = ["#c8102e", "#1f3c8f", "#f2f2f2", "#ffd200", "#7a1f3d", "#e7e2d6"];
  for (let y = h * 0.23; y < h * 0.42; y += 9) {
    for (let x = 0; x < w; x += 7) {
      g.fillStyle = crowd[Math.floor(rand() * crowd.length)];
      g.globalAlpha = 0.55 + rand() * 0.4;
      g.fillRect(x + rand() * 2, y, 4, 6);
    }
  }
  g.globalAlpha = 1;
  // Roof and floodlights.
  g.fillStyle = "#11151f";
  g.fillRect(0, h * 0.17, w, h * 0.035);
  for (const x of [w * 0.12, w * 0.38, w * 0.62, w * 0.88]) {
    const glow = g.createRadialGradient(x, h * 0.16, 2, x, h * 0.16, 60);
    glow.addColorStop(0, "rgba(255,250,230,0.95)");
    glow.addColorStop(1, "rgba(255,250,230,0)");
    g.fillStyle = glow;
    g.fillRect(x - 60, h * 0.16 - 60, 120, 120);
  }
  // LED boards.
  g.fillStyle = "#0b0f1a";
  g.fillRect(0, h * 0.44, w, h * 0.035);
  g.fillStyle = "#ffd400";
  g.font = `800 ${h * 0.026}px ${FONT}`;
  for (let x = 20; x < w; x += 300) g.fillText("TOTAL FOOTBALL   GOLDEN HOUR", x, h * 0.468);
  // Pitch in perspective with mown stripes; the left half in shade, the right in sun.
  const top = h * 0.475;
  for (let i = 0; i < 12; i += 1) {
    const y0 = top + (h - top) * (i / 12) ** 1.6;
    const y1 = top + (h - top) * ((i + 1) / 12) ** 1.6;
    g.fillStyle = i % 2 ? "#3f8a2e" : "#4c9a35";
    g.fillRect(0, y0, w, y1 - y0 + 1);
  }
  const shade = g.createLinearGradient(0, 0, w, 0);
  shade.addColorStop(0, "rgba(10,30,20,0.42)");
  shade.addColorStop(0.45, "rgba(10,30,20,0.3)");
  shade.addColorStop(0.55, "rgba(255,200,110,0.06)");
  shade.addColorStop(1, "rgba(255,190,100,0.14)");
  g.fillStyle = shade;
  g.fillRect(0, top, w, h - top);
  // Lines: halfway line and centre circle.
  g.strokeStyle = "rgba(255,255,255,0.85)";
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(w * 0.5, top);
  g.lineTo(w * 0.5, h);
  g.stroke();
  g.beginPath();
  g.ellipse(w * 0.5, h * 0.72, w * 0.16, h * 0.1, 0, 0, Math.PI * 2);
  g.stroke();
  // Players: red-blue stripes against white.
  const player = (x: number, y: number, s: number, kit: "bar" | "rma") => {
    g.fillStyle = "rgba(0,0,0,0.28)";
    g.beginPath();
    g.ellipse(x + s * 0.5, y, s * 0.9, s * 0.22, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = kit === "bar" ? "#1c2f8c" : "#f2f2f2";
    g.fillRect(x - s * 0.32, y - s * 1.6, s * 0.64, s * 1.0);
    if (kit === "bar") {
      g.fillStyle = "#b5122e";
      g.fillRect(x - s * 0.1, y - s * 1.6, s * 0.2, s * 1.0);
    }
    g.fillStyle = kit === "bar" ? "#1c2f8c" : "#f2f2f2";
    g.fillRect(x - s * 0.3, y - s * 0.62, s * 0.6, s * 0.3);
    g.fillStyle = "#c58b63";
    g.fillRect(x - s * 0.25, y - s * 0.32, s * 0.18, s * 0.32);
    g.fillRect(x + s * 0.07, y - s * 0.32, s * 0.18, s * 0.32);
    g.beginPath();
    g.arc(x, y - s * 1.82, s * 0.22, 0, Math.PI * 2);
    g.fill();
  };
  player(w * 0.43, h * 0.74, 38, "rma");
  player(w * 0.56, h * 0.8, 44, "bar");
  player(w * 0.3, h * 0.66, 30, "bar");
  player(w * 0.72, h * 0.63, 28, "rma");
  g.fillStyle = "#ffffff";
  g.beginPath();
  g.arc(w * 0.5, h * 0.79, 7, 0, Math.PI * 2);
  g.fill();
  // Title block.
  const fade = g.createLinearGradient(0, h * 0.78, 0, h);
  fade.addColorStop(0, "rgba(8,12,20,0)");
  fade.addColorStop(1, "rgba(8,12,20,0.85)");
  g.fillStyle = fade;
  g.fillRect(0, h * 0.78, w, h * 0.22);
  g.fillStyle = "#ffd400";
  g.font = `italic 900 ${h * 0.12}px ${FONT}`;
  g.fillText("TOTAL FOOTBALL", 44, h * 0.94);
  g.fillStyle = "#f6f0e2";
  g.font = `700 ${h * 0.036}px ${FONT}`;
  g.fillText("BARCELONA  VS  REAL MADRID · KICK-OFF AT GOLDEN HOUR", w * 0.52, h * 0.935, w * 0.45);
}

function cardNight(g: CanvasRenderingContext2D, w: number, h: number) {
  const rand = seeded(41);
  // Green felt under a warm lamp.
  const felt = g.createRadialGradient(w * 0.5, h * 0.45, 40, w * 0.5, h * 0.5, w * 0.7);
  felt.addColorStop(0, "#1f7a4a");
  felt.addColorStop(0.7, "#0f4a2c");
  felt.addColorStop(1, "#06241a");
  g.fillStyle = felt;
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i += 1) {
    g.fillStyle = `rgba(0,0,0,${rand() * 0.08})`;
    g.fillRect(rand() * w, rand() * h, 2, 2);
  }
  // Table rail.
  g.strokeStyle = "#5a3418";
  g.lineWidth = 34;
  g.beginPath();
  g.ellipse(w * 0.5, h * 0.46, w * 0.47, h * 0.4, 0, 0, Math.PI * 2);
  g.stroke();
  g.strokeStyle = "rgba(233,182,46,0.5)";
  g.lineWidth = 2;
  g.beginPath();
  g.ellipse(w * 0.5, h * 0.46, w * 0.42, h * 0.34, 0, 0, Math.PI * 2);
  g.stroke();
  // Cards: a fanned hand and the flop.
  const card = (x: number, y: number, rank: string, suit: string, red: boolean, angle: number) => {
    g.save();
    g.translate(x, y);
    g.rotate(angle);
    g.fillStyle = "rgba(0,0,0,0.35)";
    g.fillRect(-52, -70, 112, 156);
    g.fillStyle = "#fbfaf5";
    g.fillRect(-56, -78, 112, 156);
    g.fillStyle = red ? "#c4161c" : "#16161a";
    g.font = `800 40px ${FONT}`;
    g.fillText(rank, -46, -36);
    g.font = `700 34px Arial, sans-serif`;
    g.fillText(suit, -46, -2);
    g.font = `700 70px Arial, sans-serif`;
    g.fillText(suit, -8, 60);
    g.restore();
  };
  card(w * 0.33, h * 0.42, "10", "♥", true, -0.05);
  card(w * 0.43, h * 0.42, "J", "♥", true, 0.03);
  card(w * 0.53, h * 0.42, "Q", "♥", true, -0.02);
  card(w * 0.7, h * 0.6, "A", "♠", false, -0.22);
  card(w * 0.77, h * 0.6, "K", "♥", true, 0.12);
  // Chip stacks.
  const chips = ["#c4161c", "#1f4fb0", "#16161a", "#e9b62e"];
  for (let s = 0; s < 4; s += 1) {
    const cx = w * 0.18 + s * 54;
    for (let i = 0; i < 6 + s * 2; i += 1) {
      const cy = h * 0.66 - i * 7;
      g.fillStyle = chips[s];
      g.beginPath();
      g.ellipse(cx, cy, 24, 9, 0, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = "rgba(255,255,255,0.7)";
      g.setLineDash([5, 6]);
      g.lineWidth = 2;
      g.stroke();
      g.setLineDash([]);
    }
  }
  // Coach tip bubble.
  g.fillStyle = "rgba(8,12,20,0.78)";
  g.fillRect(w * 0.6, h * 0.1, w * 0.34, h * 0.13);
  g.fillStyle = "#e9b62e";
  g.font = `800 ${h * 0.032}px ${FONT}`;
  g.fillText("COACH", w * 0.62, h * 0.15);
  g.fillStyle = "#f6f0e2";
  g.font = `600 ${h * 0.03}px ${FONT}`;
  g.fillText("Raise. Win chance 71%, pot odds 3 to 1.", w * 0.62, h * 0.2, w * 0.3);
  // Title block.
  const fade = g.createLinearGradient(0, h * 0.74, 0, h);
  fade.addColorStop(0, "rgba(6,10,14,0)");
  fade.addColorStop(1, "rgba(6,10,14,0.88)");
  g.fillStyle = fade;
  g.fillRect(0, h * 0.74, w, h * 0.26);
  g.fillStyle = "#e9b62e";
  g.fillRect(48, h * 0.8, 40, 5);
  g.font = `700 ${h * 0.04}px ${FONT}`;
  g.fillText("HOLD'EM · BLACKJACK · LIVE COACH", 102, h * 0.816);
  g.fillStyle = "#f6f0e2";
  g.font = `800 ${h * 0.12}px ${FONT}`;
  g.fillText("Card Night", 44, h * 0.94);
}

/** Silent Orbit: a white-hot thermal frame looking down on a compound, with the gunship reticle. */
function silentOrbit(g: CanvasRenderingContext2D, w: number, h: number) {
  const rand = seeded(91);
  g.fillStyle = "#4a4c4a";
  g.fillRect(0, 0, w, h);
  // Ground grain.
  for (let i = 0; i < 2600; i += 1) {
    const v = 50 + Math.floor(rand() * 50);
    g.fillStyle = `rgba(${v},${v},${v},0.35)`;
    g.fillRect(rand() * w, rand() * h, 2 + rand() * 6, 2 + rand() * 6);
  }
  // A dirt road crossing the frame.
  g.strokeStyle = "#8d8f8a";
  g.lineWidth = 34;
  g.beginPath();
  g.moveTo(-40, h * 0.86);
  g.bezierCurveTo(w * 0.3, h * 0.7, w * 0.45, h * 0.95, w + 40, h * 0.62);
  g.stroke();
  // Cool tree canopies in clumps around the compound.
  const clumps: [number, number][] = [[0.08, 0.2], [0.17, 0.45], [0.9, 0.18], [0.86, 0.5], [0.12, 0.05], [0.95, 0.85], [0.6, 0.92]];
  for (const [cx0, cy0] of clumps) {
    for (let i = 0; i < 26; i += 1) {
      const a = rand() * Math.PI * 2;
      const d = Math.sqrt(rand()) * 80;
      const r = 10 + rand() * 14;
      g.fillStyle = `rgba(${18 + rand() * 14},${19 + rand() * 14},${18 + rand() * 14},0.95)`;
      g.beginPath();
      g.arc(w * cx0 + Math.cos(a) * d, h * cy0 + Math.sin(a) * d * 0.8, r, 0, Math.PI * 2);
      g.fill();
    }
  }
  // Compound wall.
  g.strokeStyle = "#b9bbb6";
  g.lineWidth = 6;
  g.strokeRect(w * 0.31, h * 0.09, w * 0.46, h * 0.5);
  // Houses: bright roofs, dark shadow sides.
  const houses: [number, number, number, number][] = [
    [0.35, 0.14, 0.1, 0.12], [0.5, 0.13, 0.08, 0.1], [0.63, 0.16, 0.1, 0.11],
    [0.36, 0.38, 0.08, 0.12], [0.6, 0.4, 0.12, 0.13],
  ];
  for (const [x, y, hw, hh] of houses) {
    g.fillStyle = "#141514";
    g.fillRect(w * x + 10, h * y + 12, w * hw, h * hh);
    g.fillStyle = "#c7c9c4";
    g.fillRect(w * x, h * y, w * hw, h * hh);
    g.fillStyle = "#9fa19c";
    g.fillRect(w * x + 8, h * y + 8, w * hw - 16, h * hh - 16);
  }
  // Hot targets: a convoy on the road and a burning house.
  for (let i = 0; i < 4; i += 1) {
    const t = 0.18 + i * 0.07;
    g.save();
    g.translate(w * t, h * (0.82 - i * 0.018));
    g.rotate(-0.25);
    g.fillStyle = "#ffffff";
    g.shadowColor = "#ffffff";
    g.shadowBlur = 14;
    g.fillRect(-18, -8, 36, 16);
    g.restore();
  }
  const fire = g.createRadialGradient(w * 0.66, h * 0.45, 4, w * 0.66, h * 0.45, 90);
  fire.addColorStop(0, "rgba(255,255,255,1)");
  fire.addColorStop(0.35, "rgba(255,255,255,0.55)");
  fire.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = fire;
  g.fillRect(w * 0.66 - 90, h * 0.45 - 90, 180, 180);
  // Scanlines.
  g.fillStyle = "rgba(0,0,0,0.12)";
  for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);
  // Reticle and heading ladder.
  const cx = w * 0.66;
  const cy = h * 0.45;
  g.strokeStyle = "rgba(240,244,238,0.9)";
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(40, cy); g.lineTo(cx - 60, cy);
  g.moveTo(cx + 60, cy); g.lineTo(w - 40, cy);
  g.moveTo(cx, 20); g.lineTo(cx, cy - 60);
  g.moveTo(cx, cy + 60); g.lineTo(cx, h * 0.7);
  for (let x = 80; x < w - 40; x += 60) { if (Math.abs(x - cx) > 70) { g.moveTo(x, cy - 6); g.lineTo(x, cy + 6); } }
  const b = 30;
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    g.moveTo(cx + sx * b, cy + sy * (b - 12)); g.lineTo(cx + sx * b, cy + sy * b); g.lineTo(cx + sx * (b - 12), cy + sy * b);
  }
  g.stroke();
  // Red target markers.
  g.fillStyle = "#ff3b30";
  for (const [x, y] of [[0.18, 0.77], [0.25, 0.75], [0.66, 0.38], [0.4, 0.33]]) {
    g.beginPath();
    g.moveTo(w * x - 9, h * y - 16); g.lineTo(w * x + 9, h * y - 16); g.lineTo(w * x, h * y - 4);
    g.fill();
  }
  // Title block.
  const shade = g.createLinearGradient(0, h * 0.62, 0, h);
  shade.addColorStop(0, "rgba(8,10,8,0)");
  shade.addColorStop(1, "rgba(8,10,8,0.9)");
  g.fillStyle = shade;
  g.fillRect(0, h * 0.62, w, h * 0.38);
  g.fillStyle = "#ff3b30";
  g.fillRect(48, h * 0.8, 40, 5);
  g.fillStyle = "#e9b62e";
  g.font = `700 ${h * 0.04}px ${FONT}`;
  g.fillText("DRONE GUNSHIP · RANDOM MAPS · DESTRUCTIBLE", 102, h * 0.816);
  g.fillStyle = "#f2f4ee";
  g.font = `800 ${h * 0.13}px ${FONT}`;
  g.fillText("Silent Orbit", 44, h * 0.95);
}

/** Volley Tanks: two tanks on layered hills at dusk, a shell arcing over a fresh crater. */
function volleyTanks(g: CanvasRenderingContext2D, w: number, h: number) {
  const rand = seeded(57);
  const sky = g.createLinearGradient(0, 0, 0, h * 0.75);
  sky.addColorStop(0, "#140b2e");
  sky.addColorStop(0.35, "#3b1752");
  sky.addColorStop(0.7, "#b4466a");
  sky.addColorStop(1, "#f6a35a");
  g.fillStyle = sky;
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i += 1) {
    g.fillStyle = `rgba(255,255,255,${0.2 + rand() * 0.6})`;
    g.fillRect(rand() * w, rand() * h * 0.35, 2, 2);
  }
  // Low sun with a glow.
  const sun = g.createRadialGradient(w * 0.74, h * 0.52, 10, w * 0.74, h * 0.52, 260);
  sun.addColorStop(0, "rgba(255,236,190,1)");
  sun.addColorStop(0.15, "rgba(255,200,130,0.8)");
  sun.addColorStop(1, "rgba(255,150,90,0)");
  g.fillStyle = sun;
  g.fillRect(0, 0, w, h);
  // Far mountains.
  g.fillStyle = "#4a2150";
  g.beginPath();
  g.moveTo(0, h);
  for (let x = 0; x <= w; x += 20) g.lineTo(x, h * 0.5 - Math.abs(Math.sin(x * 0.006 + 1)) * 90 - Math.sin(x * 0.021) * 14);
  g.lineTo(w, h);
  g.fill();
  // Ground profile with a crater under the right tank.
  const ground = (x: number) => {
    let y = h * 0.66 + Math.sin(x * 0.006) * 46 + Math.sin(x * 0.017 + 2) * 16;
    const d = (x - w * 0.72) / 70;
    if (Math.abs(d) < 1) y += Math.sqrt(1 - d * d) * 60;
    return y;
  };
  g.save();
  g.beginPath();
  g.moveTo(0, h);
  for (let x = 0; x <= w; x += 4) g.lineTo(x, ground(x));
  g.lineTo(w, h);
  g.closePath();
  g.clip();
  const bands = ["#5d8f3a", "#6b5a3a", "#5a4a30", "#73603d", "#4a3c28", "#5d4c33"];
  for (let i = 0; i < 14; i += 1) {
    g.fillStyle = bands[i % bands.length];
    g.beginPath();
    g.moveTo(0, h);
    for (let x = 0; x <= w; x += 8) g.lineTo(x, h * 0.66 + Math.sin(x * 0.006) * 46 + Math.sin(x * 0.017 + 2) * 16 + (i === 0 ? -20 : 10 + i * 22));
    g.lineTo(w, h);
    g.fill();
  }
  const scorch = g.createRadialGradient(w * 0.72, ground(w * 0.72) - 30, 10, w * 0.72, ground(w * 0.72) - 30, 110);
  scorch.addColorStop(0, "rgba(10,6,4,0.7)");
  scorch.addColorStop(1, "rgba(10,6,4,0)");
  g.fillStyle = scorch;
  g.fillRect(0, 0, w, h);
  g.restore();
  g.strokeStyle = "#c3ec86";
  g.lineWidth = 3;
  g.beginPath();
  for (let x = 0; x <= w; x += 4) g.lineTo(x, ground(x));
  g.stroke();
  const tank = (x: number, color: string, aim: number, tilt: number) => {
    const y = ground(x);
    g.save();
    g.translate(x, y);
    g.rotate(tilt);
    g.scale(2.4, 2.4);
    g.fillStyle = "#1b1e26";
    g.fillRect(-22, -10, 44, 10);
    g.fillStyle = "#5b6475";
    for (let i = 0; i < 6; i += 1) { g.beginPath(); g.arc(-17 + i * 6.8, -4.5, 3, 0, Math.PI * 2); g.fill(); }
    g.save();
    g.translate(0, -18);
    g.rotate(-tilt - aim);
    g.fillStyle = "#c9d1dc";
    g.fillRect(4, -2.3, 24, 4.6);
    g.restore();
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(-21, -9); g.lineTo(21, -9); g.lineTo(16, -18); g.lineTo(-14, -18);
    g.fill();
    g.beginPath();
    g.arc(0, -18, 9, Math.PI, 0);
    g.fill();
    g.restore();
  };
  tank(w * 0.2, "#ff6b5a", 0.85, -0.12);
  tank(w * 0.72, "#4dabf7", Math.PI - 0.7, 0.2);
  // Shell arc and the impact glow.
  g.strokeStyle = "rgba(255,120,90,0.85)";
  g.lineWidth = 5;
  g.setLineDash([2, 14]);
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(w * 0.24, ground(w * 0.2) - 70);
  g.quadraticCurveTo(w * 0.46, h * -0.05, w * 0.66, ground(w * 0.66) - 50);
  g.stroke();
  g.setLineDash([]);
  const boom = g.createRadialGradient(w * 0.66, ground(w * 0.66) - 50, 4, w * 0.66, ground(w * 0.66) - 50, 120);
  boom.addColorStop(0, "rgba(255,248,220,1)");
  boom.addColorStop(0.3, "rgba(255,170,70,0.8)");
  boom.addColorStop(1, "rgba(240,84,30,0)");
  g.fillStyle = boom;
  g.fillRect(0, 0, w, h);
  // Title block.
  const shade = g.createLinearGradient(0, h * 0.62, 0, h);
  shade.addColorStop(0, "rgba(10,6,14,0)");
  shade.addColorStop(1, "rgba(10,6,14,0.88)");
  g.fillStyle = shade;
  g.fillRect(0, h * 0.62, w, h * 0.38);
  g.fillStyle = "#ff7a45";
  g.fillRect(48, h * 0.8, 40, 5);
  g.fillStyle = "#ffc078";
  g.font = `700 ${h * 0.04}px ${FONT}`;
  g.fillText("ARTILLERY · DESTRUCTIBLE GROUND · 15 WEAPONS", 102, h * 0.816);
  g.fillStyle = "#fff4e6";
  g.font = `800 ${h * 0.13}px ${FONT}`;
  g.fillText("Volley Tanks", 44, h * 0.95);
}

/** Deuce Court: a night hard court seen from behind the baseline, a lime ball inside its timing ring. */
function deuceCourt(g: CanvasRenderingContext2D, w: number, h: number) {
  const rand = seeded(91);
  const sky = g.createLinearGradient(0, 0, 0, h * 0.45);
  sky.addColorStop(0, "#050822");
  sky.addColorStop(1, "#121b55");
  g.fillStyle = sky;
  g.fillRect(0, 0, w, h);
  // Crowd in the stands: rows of pixel people.
  const shirts = ["#e8384f", "#ffffff", "#2f6bff", "#ffd23f", "#c8f031", "#ff8c42", "#8b4dff", "#1fc7a6"];
  for (let row = 0; row < 7; row += 1) {
    const y = h * 0.05 + row * h * 0.045;
    g.fillStyle = row % 2 ? "#18235f" : "#141e56";
    g.fillRect(0, y + h * 0.03, w, h * 0.016);
    for (let x = 6; x < w; x += 22) {
      if (rand() < 0.1) continue;
      g.fillStyle = shirts[Math.floor(rand() * shirts.length)];
      g.fillRect(x, y + 12, 13, 15);
      g.fillStyle = ["#f1c9a5", "#d49a6a", "#a5693f", "#6e4226"][Math.floor(rand() * 4)];
      g.fillRect(x + 2, y + 3, 9, 9);
    }
  }
  // Floodlight glow.
  for (const fx of [0.12, 0.88]) {
    const glow = g.createRadialGradient(w * fx, 0, 4, w * fx, 0, 360);
    glow.addColorStop(0, "rgba(225,236,255,0.6)");
    glow.addColorStop(1, "rgba(150,180,255,0)");
    g.fillStyle = glow;
    g.fillRect(0, 0, w, h);
  }
  // Ad board.
  const top = h * 0.37;
  g.fillStyle = "#0c1445";
  g.fillRect(0, top, w, h * 0.06);
  g.fillStyle = "#c8f031";
  g.fillRect(0, top, w, 4);
  // Court in perspective.
  g.fillStyle = "#1ea38c";
  g.fillRect(0, top + h * 0.06, w, h);
  const vx = w / 2;
  const far = top + h * 0.12;
  const court = (y: number, half: number) => [vx - half, y, vx + half] as const;
  const [fl, fy, fr] = court(far, w * 0.13);
  const [nl, ny, nr] = court(h * 1.25, w * 0.62);
  g.fillStyle = "#4652d4";
  g.beginPath();
  g.moveTo(fl, fy); g.lineTo(fr, fy); g.lineTo(nr, ny); g.lineTo(nl, ny);
  g.fill();
  g.strokeStyle = "#f4f7ff";
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(fl, fy); g.lineTo(fr, fy); g.lineTo(nr, ny); g.lineTo(nl, ny); g.closePath();
  const at = (t: number) => [lerpN(fl, nl, t), lerpN(fy, ny, t), lerpN(fr, nr, t)] as const;
  // Singles sidelines, service lines and the centre service line.
  const [a0, y0, b0] = at(0);
  const [a1, y1, b1] = at(1);
  const inset = 0.125;
  g.moveTo(a0 + (b0 - a0) * inset, y0); g.lineTo(a1 + (b1 - a1) * inset, y1);
  g.moveTo(b0 - (b0 - a0) * inset, y0); g.lineTo(b1 - (b1 - a1) * inset, y1);
  for (const t of [0.17, 0.5]) { const [a, y, b] = at(t); g.moveTo(a + (b - a) * inset, y); g.lineTo(b - (b - a) * inset, y); }
  g.moveTo(vx, at(0.17)[1]); g.lineTo(vx, at(0.5)[1]);
  g.stroke();
  // Net.
  const [na, nyy, nb] = at(0.32);
  g.fillStyle = "rgba(8,12,40,0.6)";
  g.fillRect(na - 24, nyy - 30, nb - na + 48, 30);
  g.fillStyle = "#ffffff";
  g.fillRect(na - 24, nyy - 32, nb - na + 48, 5);
  g.fillStyle = "#2a3570";
  g.fillRect(na - 30, nyy - 36, 7, 36);
  g.fillRect(nb + 23, nyy - 36, 7, 36);
  // Ball with its timing ring.
  const bx = w * 0.62, by = h * 0.6;
  g.strokeStyle = "rgba(214,255,70,0.5)";
  g.lineWidth = 10;
  g.beginPath(); g.moveTo(w * 0.42, h * 0.3); g.quadraticCurveTo(w * 0.55, h * 0.36, bx - 14, by - 8); g.stroke();
  g.strokeStyle = "#c8f031";
  g.lineWidth = 7;
  g.beginPath(); g.arc(bx, by, 54, 0, Math.PI * 2); g.stroke();
  g.fillStyle = "#0b1030";
  g.beginPath(); g.arc(bx, by, 21, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#dcf53a";
  g.beginPath(); g.arc(bx, by, 18, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#ffffff";
  g.lineWidth = 3;
  g.beginPath(); g.arc(bx - 19, by, 13, -0.9, 0.9); g.stroke();
  // Title block.
  const shade = g.createLinearGradient(0, h * 0.62, 0, h);
  shade.addColorStop(0, "rgba(5,8,34,0)");
  shade.addColorStop(1, "rgba(5,8,34,0.9)");
  g.fillStyle = shade;
  g.fillRect(0, h * 0.62, w, h * 0.38);
  g.fillStyle = "#c8f031";
  g.fillRect(48, h * 0.8, 40, 5);
  g.fillStyle = "#d8f57a";
  g.font = `700 ${h * 0.04}px ${FONT}`;
  g.fillText("TAP TO RALLY · HOLD TO DRIVE · VS CPU", 102, h * 0.816);
  g.fillStyle = "#ffffff";
  g.font = `800 ${h * 0.13}px ${FONT}`;
  g.fillText("Deuce Court", 44, h * 0.95);
}

/** Matchnight: a floodlit pitch from the high broadcast camera, blaugrana against white, a lofted ball with its landing ring. */
function matchnight(g: CanvasRenderingContext2D, w: number, h: number) {
  const rand = seeded(37);
  const sky = g.createLinearGradient(0, 0, 0, h * 0.3);
  sky.addColorStop(0, "#050822");
  sky.addColorStop(1, "#111a52");
  g.fillStyle = sky;
  g.fillRect(0, 0, w, h);
  // Far stand: rows of pixel fans in both clubs' colours.
  const shirts = ["#174d9c", "#a3123a", "#f4f4f0", "#f4f4f0", "#c8f031", "#ffd23f"];
  for (let row = 0; row < 5; row += 1) {
    const y = h * 0.02 + row * h * 0.045;
    g.fillStyle = row % 2 ? "#18235f" : "#141e56";
    g.fillRect(0, y + h * 0.03, w, h * 0.016);
    for (let x = 4; x < w; x += 18) {
      if (rand() < 0.12) continue;
      g.fillStyle = shirts[Math.floor(rand() * shirts.length)];
      g.fillRect(x, y + 11, 11, 13);
      g.fillStyle = ["#f1c9a5", "#d49a6a", "#a5693f", "#6e4226"][Math.floor(rand() * 4)];
      g.fillRect(x + 2, y + 3, 7, 7);
    }
  }
  for (const fx of [0.1, 0.9]) {
    const glow = g.createRadialGradient(w * fx, 0, 4, w * fx, 0, 380);
    glow.addColorStop(0, "rgba(225,236,255,0.55)");
    glow.addColorStop(1, "rgba(150,180,255,0)");
    g.fillStyle = glow;
    g.fillRect(0, 0, w, h);
  }
  // LED board.
  const top = h * 0.25;
  g.fillStyle = "#0c1445";
  g.fillRect(0, top, w, h * 0.045);
  g.fillStyle = "#c8f031";
  g.fillRect(0, top + h * 0.041, w, 4);
  g.font = `800 ${h * 0.026}px ${FONT}`;
  for (let x = 24; x < w; x += 330) g.fillText("MATCHNIGHT   BARÇA V MADRID", x, top + h * 0.03);
  // Pitch with mown stripes, seen from high in the main stand.
  const p0 = top + h * 0.05;
  for (let i = 0; i < 14; i += 1) {
    g.fillStyle = i % 2 ? "#2f9a4a" : "#2a9044";
    g.fillRect((w / 14) * i, p0, w / 14 + 1, h - p0);
  }
  g.strokeStyle = "rgba(244,248,255,0.9)";
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(0, p0 + 10); g.lineTo(w, p0 + 10);
  g.moveTo(w * 0.5, p0 + 10); g.lineTo(w * 0.47, h);
  g.stroke();
  g.beginPath();
  g.ellipse(w * 0.485, h * 0.62, w * 0.13, h * 0.12, 0, 0, Math.PI * 2);
  g.stroke();
  // Penalty box on the right.
  g.beginPath();
  g.moveTo(w, p0 + h * 0.1); g.lineTo(w * 0.83, p0 + h * 0.1); g.lineTo(w * 0.8, h * 0.92); g.lineTo(w, h * 0.92);
  g.stroke();
  // Players: little outlined figures, blaugrana stripes against all white.
  const player = (x: number, y: number, home: boolean) => {
    g.fillStyle = "rgba(4,30,14,0.3)";
    g.beginPath(); g.ellipse(x + 6, y + 30, 14, 5, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#0b1030";
    g.lineWidth = 3;
    g.fillStyle = home ? "#174d9c" : "#f4f4f0";
    g.fillRect(x - 8, y - 8, 16, 18); g.strokeRect(x - 8, y - 8, 16, 18);
    if (home) { g.fillStyle = "#a3123a"; g.fillRect(x - 3, y - 7, 5, 16); }
    g.fillStyle = home ? "#174d9c" : "#f4f4f0";
    g.fillRect(x - 7, y + 10, 6, 18); g.fillRect(x + 2, y + 10, 6, 18);
    g.strokeRect(x - 7, y + 10, 6, 18); g.strokeRect(x + 2, y + 10, 6, 18);
    g.fillStyle = "#e0ac7e";
    g.beginPath(); g.arc(x, y - 15, 7, 0, Math.PI * 2); g.fill(); g.stroke();
  };
  const spots: [number, number, boolean][] = [
    [0.2, 0.45, true], [0.33, 0.7, true], [0.42, 0.42, false], [0.55, 0.5, true], [0.6, 0.75, false],
    [0.68, 0.4, false], [0.74, 0.58, true], [0.86, 0.5, false], [0.9, 0.68, true], [0.28, 0.56, false],
  ];
  for (const [sx, sy, home] of spots) player(w * sx, h * sy, home);
  // A lofted ball toward the box with its ground ring and landing marker.
  const bx = w * 0.7, by = h * 0.33;
  g.strokeStyle = "rgba(255,255,255,0.4)";
  g.lineWidth = 6;
  g.beginPath(); g.moveTo(w * 0.56, h * 0.47); g.quadraticCurveTo(w * 0.63, h * 0.28, bx - 8, by + 2); g.stroke();
  g.strokeStyle = "#c8f031";
  g.lineWidth = 4;
  g.beginPath(); g.ellipse(bx, h * 0.5, 24, 9, 0, 0, Math.PI * 2); g.stroke();
  g.setLineDash([6, 7]);
  g.beginPath(); g.moveTo(bx, h * 0.5); g.lineTo(bx, by + 10); g.stroke();
  g.setLineDash([]);
  g.strokeStyle = "#ffffff";
  g.beginPath(); g.ellipse(w * 0.82, h * 0.6, 30, 12, 0, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(w * 0.82 - 14, h * 0.6 - 6); g.lineTo(w * 0.82 + 14, h * 0.6 + 6); g.moveTo(w * 0.82 + 14, h * 0.6 - 6); g.lineTo(w * 0.82 - 14, h * 0.6 + 6); g.stroke();
  g.fillStyle = "#0b1030";
  g.beginPath(); g.arc(bx, by, 12, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#ffffff";
  g.beginPath(); g.arc(bx, by, 9.5, 0, Math.PI * 2); g.fill();
  // Title block.
  const shade = g.createLinearGradient(0, h * 0.62, 0, h);
  shade.addColorStop(0, "rgba(5,8,34,0)");
  shade.addColorStop(1, "rgba(5,8,34,0.9)");
  g.fillStyle = shade;
  g.fillRect(0, h * 0.62, w, h * 0.38);
  g.fillStyle = "#c8f031";
  g.fillRect(48, h * 0.8, 40, 5);
  g.fillStyle = "#d8f57a";
  g.font = `700 ${h * 0.04}px ${FONT}`;
  g.fillText("BARÇA V MADRID · 11 V 11 · VS CPU", 102, h * 0.816);
  g.fillStyle = "#ffffff";
  g.font = `800 ${h * 0.13}px ${FONT}`;
  g.fillText("Matchnight", 44, h * 0.95);
}

function lerpN(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function generic(g: CanvasRenderingContext2D, w: number, h: number, project: Project) {
  const background = g.createLinearGradient(0, 0, w, h);
  background.addColorStop(0, "#06102c");
  background.addColorStop(1, "#0a1f55");
  g.fillStyle = background;
  g.fillRect(0, 0, w, h);
  g.fillStyle = "#ffd400";
  g.font = `italic 900 ${h * 0.16}px ${FONT}`;
  g.fillText(project.title.toUpperCase(), 48, h * 0.5, w - 96);
  g.fillStyle = "#ffffff";
  g.font = `700 ${h * 0.06}px ${FONT}`;
  g.fillText(project.medium.toUpperCase(), 52, h * 0.62, w - 96);
}

export function posterTexture(project: Project): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1280;
  canvas.height = 720;
  const g = canvas.getContext("2d")!;
  if (project.id === "ridgeline") ridgeline(g, canvas.width, canvas.height);
  else if (project.id === "total-football") totalFootball(g, canvas.width, canvas.height);
  else if (project.id === "casino-game") cardNight(g, canvas.width, canvas.height);
  else if (project.id === "silent-orbit") silentOrbit(g, canvas.width, canvas.height);
  else if (project.id === "volley-tanks") volleyTanks(g, canvas.width, canvas.height);
  else if (project.id === "deuce-court") deuceCourt(g, canvas.width, canvas.height);
  else if (project.id === "matchnight") matchnight(g, canvas.width, canvas.height);
  else generic(g, canvas.width, canvas.height, project);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.minFilter = LinearFilter;
  texture.generateMipmaps = false;
  texture.anisotropy = 8;
  return texture;
}

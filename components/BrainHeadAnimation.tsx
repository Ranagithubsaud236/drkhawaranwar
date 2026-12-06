"use client";

import { useEffect, useRef } from "react";

/**
 * Hero animation (plays once, then stays alive):
 *  1. starts zoomed deep inside blue neuron fibres with travelling impulses
 *  2. pulls back through the dense neural mass
 *  3. ends on a glowing blue head with a golden brain made of those fibres
 *
 * Everything is drawn on canvas in a fixed 640x360 "world", scaled to fit.
 */

const WORLD_W = 640;
const WORLD_H = 360;
const ZOOM_START = 18;
const ZOOM_DURATION = 11; // seconds
const STEP = 0.7; // world px between fibre points

type Pt = { x: number; y: number };
type Pulse = { fiber: number; pos: number; trail: number; speedPx: number; age: number };

// small deterministic PRNG so the brain always looks the same
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ---------- head & brain geometry (world coords, profile facing left) ---------- */

const BRAIN = { cx: 418, cy: 112, rx: 92, ry: 66 };
const CEREBELLUM = { cx: 468, cy: 176, rx: 30, ry: 17 };

function inBrain(x: number, y: number) {
  const a = (x - BRAIN.cx) / BRAIN.rx;
  const b = (y - BRAIN.cy) / BRAIN.ry;
  // slightly flatter underside, like a real brain
  const main = a * a + (b > 0 ? b * b * 1.35 : b * b) <= 1;
  const c = (x - CEREBELLUM.cx) / CEREBELLUM.rx;
  const d = (y - CEREBELLUM.cy) / CEREBELLUM.ry;
  const stem = x > 438 && x < 462 && y > 150 && y < 222 && Math.abs(x - (450 + (y - 150) * 0.06)) < 9;
  return main || c * c + d * d <= 1 || stem;
}

function headPath() {
  const p = new Path2D();
  p.moveTo(400, 28);
  p.bezierCurveTo(470, 26, 525, 65, 528, 125);
  p.bezierCurveTo(531, 180, 515, 225, 492, 252);
  p.bezierCurveTo(482, 275, 488, 320, 505, 362);
  p.lineTo(335, 362);
  p.bezierCurveTo(340, 330, 342, 305, 345, 292);
  p.bezierCurveTo(335, 290, 322, 285, 318, 272);
  p.bezierCurveTo(314, 262, 318, 255, 312, 250);
  p.bezierCurveTo(306, 247, 308, 242, 304, 238);
  p.bezierCurveTo(300, 234, 306, 228, 302, 222);
  p.bezierCurveTo(298, 215, 300, 210, 298, 206);
  p.bezierCurveTo(290, 205, 282, 200, 284, 194);
  p.bezierCurveTo(288, 180, 298, 172, 300, 160);
  p.bezierCurveTo(303, 150, 296, 140, 300, 125);
  p.bezierCurveTo(305, 70, 345, 30, 400, 28);
  p.closePath();
  return p;
}

function earPath() {
  const p = new Path2D();
  p.ellipse(452, 192, 14, 24, -0.15, 0, Math.PI * 2);
  return p;
}

function buildFibers(rand: () => number) {
  const fibers: Pt[][] = [];
  const COUNT = 460;
  let guard = 0;
  while (fibers.length < COUNT && guard++ < 20000) {
    let x = BRAIN.cx + (rand() * 2 - 1) * BRAIN.rx * 1.1;
    let y = BRAIN.cy + (rand() * 2 - 1) * BRAIN.ry * 1.6;
    if (!inBrain(x, y)) continue;
    let ang = rand() * Math.PI * 2;
    let av = 0;
    const len = Math.floor((35 + rand() * 70) / STEP);
    const pts: Pt[] = [{ x, y }];
    for (let i = 0; i < len; i++) {
      av += (rand() - 0.5) * 0.09;
      av *= 0.93;
      ang += av;
      let nx = x + Math.cos(ang) * STEP;
      let ny = y + Math.sin(ang) * STEP;
      let tries = 0;
      while (!inBrain(nx, ny) && tries++ < 8) {
        ang += Math.PI * (0.35 + rand() * 0.5);
        nx = x + Math.cos(ang) * STEP;
        ny = y + Math.sin(ang) * STEP;
      }
      if (tries >= 8) break;
      x = nx;
      y = ny;
      pts.push({ x, y });
    }
    if (pts.length > 30) fibers.push(pts);
  }
  return fibers;
}

function fibersToPath(fibers: Pt[][]) {
  const path = new Path2D();
  for (const pts of fibers) {
    path.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length - 1; i += 2) {
      const mx = (pts[i].x + pts[i + 1].x) / 2;
      const my = (pts[i].y + pts[i + 1].y) / 2;
      path.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
    }
  }
  return path;
}

export default function BrainHeadAnimation({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rand = mulberry32(20261201);
    const fibers = buildFibers(rand);
    const fiberPath = fibersToPath(fibers);
    const head = headPath();
    const ear = earPath();
    const FOCUS0 = { x: BRAIN.cx + 18, y: BRAIN.cy - 8 };
    const CENTER = { x: WORLD_W / 2, y: WORLD_H / 2 };

    let cssW = 0;
    let cssH = 0;
    let dpr = 1;
    let k = 1; // css px per world px
    let raf = 0;
    let visible = true;
    let elapsed = reduced ? ZOOM_DURATION + 1 : 0;
    let last = performance.now();
    const pulses: Pulse[] = [];

    const camera = (t: number) => {
      const e = easeInOutCubic(clamp01(t / ZOOM_DURATION));
      const s = Math.pow(ZOOM_START, 1 - e);
      const w = (s - 1) / (ZOOM_START - 1);
      const f = { x: CENTER.x + (FOCUS0.x - CENTER.x) * w, y: CENTER.y + (FOCUS0.y - CENTER.y) * w };
      return { e, s, f };
    };

    const toScreen = (p: Pt, s: number, f: Pt) => ({
      x: ((p.x - f.x) * s + CENTER.x) * k,
      y: ((p.y - f.y) * s + CENTER.y) * k,
    });

    const spawnPulse = (s: number, f: Pt): Pulse => {
      const halfW = WORLD_W / 2 / s;
      const halfH = WORLD_H / 2 / s;
      for (let n = 0; n < 40; n++) {
        const fi = Math.floor(Math.random() * fibers.length);
        const pts = fibers[fi];
        for (let i = 0; i < pts.length; i += 6) {
          if (Math.abs(pts[i].x - f.x) < halfW && Math.abs(pts[i].y - f.y) < halfH) {
            return { fiber: fi, pos: i, trail: 14 + Math.random() * 20, speedPx: 90 + Math.random() * 110, age: 0 };
          }
        }
      }
      const fi = Math.floor(Math.random() * fibers.length);
      return { fiber: fi, pos: 0, trail: 18, speedPx: 120, age: 0 };
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      cssW = Math.max(1, r.width);
      cssH = Math.max(1, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      k = cssW / WORLD_W;
    };

    const draw = (dt: number) => {
      elapsed += dt;
      const { e, s, f } = camera(elapsed);
      const zoomLevel = Math.log(s) / Math.log(ZOOM_START); // 1 = fully zoomed in, 0 = out
      const gold = smooth(0.55, 0.95, e);
      const headIn = smooth(0.45, 0.9, e);

      // background
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      const hc = toScreen({ x: 420, y: 150 }, s, f);
      const bg = ctx.createRadialGradient(hc.x, hc.y, 0, hc.x, hc.y, Math.max(cssW, cssH) * 0.8);
      bg.addColorStop(0, `rgb(${lerp(16, 8, headIn)}, ${lerp(36, 22, headIn)}, ${lerp(74, 52, headIn)})`);
      bg.addColorStop(1, "#0e1920");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cssW, cssH);

      // world transform
      const m = dpr * k * s;
      const tx = (CENTER.x - f.x * s) * k * dpr;
      const ty = (CENTER.y - f.y * s) * k * dpr;
      ctx.setTransform(m, 0, 0, m, tx, ty);

      // head body
      if (headIn > 0) {
        ctx.globalAlpha = headIn;
        const hg = ctx.createRadialGradient(410, 150, 10, 410, 170, 230);
        hg.addColorStop(0, "rgba(40, 120, 255, 0.10)");
        hg.addColorStop(0.7, "rgba(30, 110, 255, 0.20)");
        hg.addColorStop(1, "rgba(60, 160, 255, 0.35)");
        ctx.fillStyle = hg;
        ctx.fill(head);
        // inner rim glow (fresnel look)
        ctx.save();
        ctx.clip(head);
        ctx.globalCompositeOperation = "lighter";
        for (const [w, a] of [
          [46, 0.08],
          [24, 0.14],
          [10, 0.22],
        ] as const) {
          ctx.lineWidth = w;
          ctx.strokeStyle = `rgba(70, 160, 255, ${a})`;
          ctx.stroke(head);
        }
        ctx.restore();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = "rgba(120, 200, 255, 0.85)";
        ctx.stroke(head);
        ctx.lineWidth = 8;
        ctx.strokeStyle = "rgba(60, 150, 255, 0.18)";
        ctx.stroke(head);
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = "rgba(120, 200, 255, 0.5)";
        ctx.stroke(ear);
        ctx.globalCompositeOperation = "source-over";
      }

      // golden glow behind the brain
      if (gold > 0) {
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = gold;
        const gg = ctx.createRadialGradient(BRAIN.cx, BRAIN.cy, 5, BRAIN.cx, BRAIN.cy + 10, 120);
        gg.addColorStop(0, "rgba(255, 170, 70, 0.45)");
        gg.addColorStop(0.6, "rgba(255, 120, 40, 0.15)");
        gg.addColorStop(1, "rgba(255, 120, 40, 0)");
        ctx.fillStyle = gg;
        ctx.beginPath();
        ctx.arc(BRAIN.cx, BRAIN.cy + 10, 120, 0, Math.PI * 2);
        ctx.fill();
      }

      // fibres
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 1;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      const r = Math.round(lerp(105, 255, gold));
      const g = Math.round(lerp(160, 178, gold));
      const b = Math.round(lerp(255, 95, gold));
      const lwCore = lerp(0.35, 1.5, zoomLevel);
      ctx.lineWidth = (lwCore * 4) / s;
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${lerp(0.05, 0.12, zoomLevel)})`;
      ctx.stroke(fiberPath);
      ctx.lineWidth = lwCore / s;
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${lerp(0.4, 0.85, zoomLevel)})`;
      ctx.stroke(fiberPath);

      // impulses
      const target = Math.round(lerp(26, 46, 1 - zoomLevel));
      while (pulses.length < target) pulses.push(spawnPulse(s, f));
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        const pts = fibers[p.fiber];
        p.age += dt;
        p.pos += ((p.speedPx / Math.max(1, s * 0.55)) / STEP) * dt;
        if (p.pos >= pts.length - 1) {
          pulses[i] = spawnPulse(s, f);
          continue;
        }
        const head_ = Math.floor(p.pos);
        const tailLen = Math.max(4, p.trail * (0.6 + zoomLevel));
        const tail = Math.max(0, Math.floor(head_ - tailLen));
        if (!pts[head_] || !pts[tail]) {
          pulses[i] = spawnPulse(s, f);
          continue;
        }
        const fade = Math.min(1, p.age * 3) * Math.min(1, (pts.length - head_) / 12);
        const pr = Math.round(lerp(240, 255, gold));
        const pg = Math.round(lerp(215, 236, gold));
        const pb = Math.round(lerp(255, 190, gold));

        ctx.beginPath();
        ctx.moveTo(pts[tail].x, pts[tail].y);
        for (let j = tail + 1; j <= head_; j++) ctx.lineTo(pts[j].x, pts[j].y);
        ctx.lineWidth = (lerp(2.5, 9, zoomLevel)) / s;
        ctx.strokeStyle = `rgba(${pr}, ${pg}, ${pb}, ${0.25 * fade})`;
        ctx.stroke();
        ctx.lineWidth = (lerp(0.8, 2.6, zoomLevel)) / s;
        ctx.strokeStyle = `rgba(${pr}, ${pg}, ${pb}, ${0.9 * fade})`;
        ctx.stroke();

        const hp = pts[head_];
        const rad = lerp(3, 22, zoomLevel) / s;
        const hg2 = ctx.createRadialGradient(hp.x, hp.y, 0, hp.x, hp.y, rad);
        hg2.addColorStop(0, `rgba(255, 255, 255, ${0.95 * fade})`);
        hg2.addColorStop(0.3, `rgba(${pr}, ${pg}, ${pb}, ${0.5 * fade})`);
        hg2.addColorStop(1, `rgba(${pr}, ${pg}, ${pb}, 0)`);
        ctx.fillStyle = hg2;
        ctx.beginPath();
        ctx.arc(hp.x, hp.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(dt);
      if (visible) raf = requestAnimationFrame(loop);
    };

    const resume = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      if (reduced) {
        draw(0);
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    resize();
    draw(0); // paint immediately so it's never blank
    resume();

    const ro = new ResizeObserver(() => {
      resize();
      draw(0);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      if (visible) resume();
      else cancelAnimationFrame(raf);
    });
    io.observe(canvas);

    const onVis = () => {
      visible = !document.hidden;
      if (visible) resume();
      else cancelAnimationFrame(raf);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`block h-full w-full ${className}`} />;
}

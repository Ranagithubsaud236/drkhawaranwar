"use client";

import { useEffect, useRef } from "react";

/**
 * Animated neuron-fibre background.
 * Thin blue fibres on deep navy, with glowing white/pink impulses
 * travelling along them. Pure canvas, no video file needed.
 */

type Pt = { x: number; y: number };
type Fiber = { pts: Pt[] };
type Layer = {
  canvas: HTMLCanvasElement;
  fibers: Fiber[];
  depth: number; // 0 = far, 1 = near
  phase: number;
};
type Pulse = {
  layer: number;
  fiber: number;
  pos: number; // index along fibre (float)
  speed: number; // points per second
  trail: number; // points
  life: number;
};

const STEP = 4; // px between fibre sample points
const OVERSCAN = 1.18; // layers are drawn larger than the viewport so they can drift

function rand(a: number, b: number) {
  return a + Math.random() * (b - a);
}

function makeFiber(w: number, h: number, len: number): Fiber {
  const pts: Pt[] = [];
  let x = rand(-0.1, 1.1) * w;
  let y = rand(-0.1, 1.1) * h;
  let ang = rand(0, Math.PI * 2);
  let av = 0;
  const n = Math.floor(len / STEP);
  for (let i = 0; i < n; i++) {
    pts.push({ x, y });
    av += rand(-0.035, 0.035);
    av *= 0.94;
    ang += av;
    x += Math.cos(ang) * STEP;
    y += Math.sin(ang) * STEP;
  }
  return { pts };
}

function strokePath(ctx: CanvasRenderingContext2D, pts: Pt[], a: number, b: number) {
  ctx.beginPath();
  ctx.moveTo(pts[a].x, pts[a].y);
  for (let i = a + 1; i <= b; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();
}

function buildLayer(w: number, h: number, depth: number, dpr: number): Layer {
  const lw = Math.ceil(w * OVERSCAN);
  const lh = Math.ceil(h * OVERSCAN);
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(lw * dpr);
  canvas.height = Math.ceil(lh * dpr);
  const ctx = canvas.getContext("2d")!;
  ctx.scale(dpr, dpr);

  const area = (lw * lh) / (1600 * 900);
  const count = Math.round((depth === 0 ? 26 : depth === 0.5 ? 18 : 10) * Math.max(0.45, area));
  const fibers: Fiber[] = [];

  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (let i = 0; i < count; i++) {
    const f = makeFiber(lw, lh, rand(500, 1500) * (0.6 + depth * 0.6));
    fibers.push(f);

    // main fibre
    const alpha = depth === 0 ? 0.28 : depth === 0.5 ? 0.5 : 0.75;
    const width = depth === 0 ? 0.6 : depth === 0.5 ? 1 : 1.6;
    ctx.strokeStyle = `rgba(92, 150, 255, ${alpha})`;
    ctx.lineWidth = width;
    ctx.shadowColor = "rgba(80, 140, 255, 0.9)";
    ctx.shadowBlur = depth === 1 ? 6 : depth === 0.5 ? 3 : 0;
    strokePath(ctx, f.pts, 0, f.pts.length - 1);

    // fine twigs branching off
    ctx.shadowBlur = 0;
    ctx.lineWidth = width * 0.5;
    ctx.strokeStyle = `rgba(120, 170, 255, ${alpha * 0.7})`;
    const twigs = Math.floor(f.pts.length / 40);
    for (let t = 0; t < twigs; t++) {
      const start = f.pts[Math.floor(rand(0, f.pts.length))];
      let x = start.x;
      let y = start.y;
      let ang = rand(0, Math.PI * 2);
      ctx.beginPath();
      ctx.moveTo(x, y);
      const tl = Math.floor(rand(4, 14));
      for (let k = 0; k < tl; k++) {
        ang += rand(-0.4, 0.4);
        x += Math.cos(ang) * STEP;
        y += Math.sin(ang) * STEP;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  return { canvas, fibers, depth, phase: rand(0, Math.PI * 2) };
}

export default function NeuronBackground({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let layers: Layer[] = [];
    let pulses: Pulse[] = [];
    let raf = 0;
    let last = performance.now();
    let start = last;
    let visible = true;

    const layerTransform = (L: Layer, t: number) => {
      // slow drifting "camera" movement, stronger for nearer layers
      const amp = 0.025 + L.depth * 0.05;
      const ox = -((OVERSCAN - 1) / 2) * w + Math.sin(t * 0.00006 + L.phase) * amp * w;
      const oy = -((OVERSCAN - 1) / 2) * h + Math.cos(t * 0.00005 + L.phase) * amp * h;
      const s = 1 + 0.03 * Math.sin(t * 0.00004 + L.phase);
      return { ox, oy, s };
    };

    const spawnPulse = (): Pulse => {
      const layer = Math.random() < 0.65 ? 2 : 1;
      const L = layers[layer];
      const fiber = Math.floor(Math.random() * L.fibers.length);
      return {
        layer,
        fiber,
        pos: rand(0, L.fibers[fiber].pts.length * 0.3),
        speed: rand(40, 95),
        trail: Math.floor(rand(14, 34)),
        life: 0,
      };
    };

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      layers = [buildLayer(w, h, 0, dpr), buildLayer(w, h, 0.5, dpr), buildLayer(w, h, 1, dpr)];
      const n = Math.round(Math.max(8, Math.min(26, (w * h) / 70000)));
      pulses = Array.from({ length: n }, spawnPulse);
    };

    const drawPulse = (p: Pulse) => {
      const pts = layers[p.layer].fibers[p.fiber].pts;
      const head = Math.floor(p.pos);
      if (head >= pts.length) return;
      const tail = Math.max(0, head - p.trail);
      const fade = Math.min(1, p.life * 2) * Math.min(1, (pts.length - head) / 20);
      const near = p.layer === 2 ? 1 : 0.7;

      ctx.lineCap = "round";
      // soft glow along the lit section of fibre
      ctx.strokeStyle = `rgba(150, 180, 255, ${0.22 * fade})`;
      ctx.lineWidth = 7 * near;
      strokePath(ctx, pts, tail, head);
      // brighter core, fading towards the tail
      const segs = 4;
      for (let s = 0; s < segs; s++) {
        const a = Math.floor(tail + ((head - tail) * s) / segs);
        const b = Math.floor(tail + ((head - tail) * (s + 1)) / segs);
        if (b <= a) continue;
        ctx.strokeStyle = `rgba(235, 215, 255, ${((s + 1) / segs) * 0.85 * fade})`;
        ctx.lineWidth = (1 + s * 0.5) * near;
        strokePath(ctx, pts, a, b);
      }
      // glowing head
      const { x, y } = pts[head];
      const r = 16 * near;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(255, 255, 255, ${0.95 * fade})`);
      g.addColorStop(0.25, `rgba(240, 200, 255, ${0.55 * fade})`);
      g.addColorStop(1, "rgba(120, 140, 255, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now - start;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // deep navy base with a lighter centre
      const bg = ctx.createRadialGradient(w * 0.62, h * 0.45, 0, w * 0.62, h * 0.45, Math.max(w, h) * 0.75);
      bg.addColorStop(0, "#0c2a5e");
      bg.addColorStop(0.55, "#071a3d");
      bg.addColorStop(1, "#040813");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      layers.forEach((L, li) => {
        const { ox, oy, s } = layerTransform(L, t);
        ctx.setTransform(dpr * s, 0, 0, dpr * s, ox * dpr, oy * dpr);
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 1;
        ctx.drawImage(L.canvas, 0, 0, L.canvas.width / dpr, L.canvas.height / dpr);
        for (const p of pulses) if (p.layer === li) drawPulse(p);
      });
      ctx.globalCompositeOperation = "source-over";

      if (!reduced) {
        for (let i = 0; i < pulses.length; i++) {
          const p = pulses[i];
          p.pos += p.speed * dt;
          p.life += dt;
          const len = layers[p.layer].fibers[p.fiber].pts.length;
          if (p.pos >= len - 1) pulses[i] = spawnPulse();
        }
      }
    };

    const loop = (now: number) => {
      frame(now);
      if (!reduced && visible) raf = requestAnimationFrame(loop);
    };

    const resume = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };

    setup();
    resume();

    let resizeTimer: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setup();
        resume();
      }, 150);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      if (visible) resume();
    });
    io.observe(canvas);

    const onVis = () => {
      visible = !document.hidden;
      if (visible) resume();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      start = 0;
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`block h-full w-full ${className}`} />;
}

import { useEffect, useRef, useState } from "react";
import { useTheme } from "../utils/theme.ts";

/**
 * Full-screen tile pond (canvas, fixed). Koi are built from square tiles: a spine follows the head,
 * every cell near the spine is coloured (blue / orange / cream patches, slate edges, fins, eyes) and
 * carries a tiny glyph. Original code; the look is inspired by a pixel-koi reference.
 * Cursor gently scares koi, a click on empty space drops food. Driven from outside via `pond()`.
 */
export const PALETTES = ["koi", "gold", "ink"] as const;
export type PaletteName = typeof PALETTES[number];
export type PondMsg =
  | { type: "koi"; delta?: number; set?: number }
  | { type: "feed"; n?: number }
  | { type: "pause" | "play" | "toggle" | "scatter" | "reset" }
  | { type: "speed"; value: number }
  | { type: "palette"; name?: PaletteName }
  | { type: "grid"; on?: boolean };

/** Live state, readable by the console and the HUD. */
export const pondStats = { koi: 0, food: 0, paused: false, palette: "koi" as PaletteName, speed: 1, grid: true };
export const pond = (m: PondMsg) => globalThis.dispatchEvent(new CustomEvent("pond", { detail: m }));

// tile colours by type: 1 edge, 2-4 blues, 5-6 oranges, 7 cream, 8 eye, 9 fin, 10 brown rim, 11 food
const PAL: Record<PaletteName, string[]> = {
  koi: ["", "#2a3044", "#4a6bdf", "#3f5dc8", "#2c4290", "#e0743a", "#eb9a62", "#d9b48f", "#0e1020", "#222738", "#6a3524", "#e9c46a"],
  gold: ["", "#3a3020", "#d9a441", "#c48f2e", "#8f6420", "#e8602c", "#f2a65a", "#f1dfb0", "#1a1208", "#2d2518", "#6b3b1c", "#9fe8c8"],
  ink: ["", "#2b2d33", "#8b91a0", "#767c8c", "#555a68", "#c9ccd6", "#dfe1e8", "#f0f1f5", "#0b0b0e", "#202228", "#3d3f47", "#e9c46a"],
};
const LIGHT_FIX: Record<number, string> = { 1: "#c3c9dc", 9: "#d3d8e6", 8: "#1b1f33" };
const LENGTHS = [30, 22, 16, 26, 12, 20, 14]; // initial koi, in cells (before scaling)
const MAX_KOI = 24;

type P = { x: number; y: number };
type Koi = { x: number; y: number; a: number; len: number; W: number; sp: number; seed: number; ph: number; spine: P[] };
type Food = { x: number; y: number; born: number };

const angDiff = (a: number, b: number) => {
  let d = b - a;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  return d;
};
const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
/** Half-width of the body along the spine, u: 0 head .. 1 tail, W: max half-width in cells. */
const halfWidth = (u: number, W: number) =>
  u > 0.8 ? W * (0.2 + (u - 0.8) * 3.2) : W * Math.pow(Math.sin(Math.PI * (0.1 + 0.83 * (u / 0.8))), 0.8);

function Pond() {
  const ref = useRef<HTMLCanvasElement>(null);
  const theme = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let cell = 16, cols = 0, rows = 0, scale = 1, raf = 0, last = 0, t = 0, W0 = 0, H0 = 0;
    let koi: Koi[] = [];
    let food: Food[] = [];
    let cursor: P & { on: boolean } = { x: 0, y: 0, on: false };
    const light = theme === "light";
    pondStats.paused = !!reduce;
    pondStats.grid = !document.body.classList.contains("no-grid");

    const emit = () => globalThis.dispatchEvent(new CustomEvent("pondstats"));
    const sync = () => {
      if (pondStats.koi === koi.length && pondStats.food === food.length) return;
      pondStats.koi = koi.length;
      pondStats.food = food.length;
      emit();
    };

    const spawn = (L: number): Koi => {
      const len = Math.max(8, Math.round(L * scale));
      const x = Math.random() * cols, y = Math.random() * rows, a = Math.random() * Math.PI * 2;
      return {
        x, y, a, len, W: Math.max(1.6, len * 0.15), sp: 2.2 + Math.random() * 1.6, seed: Math.random() * 100, ph: 0,
        spine: Array.from({ length: len }, (_, i) => ({ x: x - Math.cos(a) * i, y: y - Math.sin(a) * i })),
      };
    };
    const reset = () => { koi = LENGTHS.map(spawn); food = []; sync(); };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      W0 = r.width; H0 = r.height;
      cell = W0 < 700 ? 12 : 16;
      const dpr = Math.min(globalThis.devicePixelRatio || 1, 2);
      canvas.width = W0 * dpr;
      canvas.height = H0 * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const wasEmpty = cols === 0;
      cols = Math.ceil(W0 / cell);
      rows = Math.ceil(H0 / cell);
      scale = Math.min(1.5, Math.max(0.5, cols / 90));
      if (wasEmpty) reset();
    };

    const step = (dt: number) => {
      t += dt;
      const speed = pondStats.speed;
      for (const k of koi) {
        let turn = Math.sin(t * 0.35 + k.seed) * 0.45 + Math.sin(t * 0.17 + k.seed * 1.7) * 0.35; // wander
        let boost = 1;
        const m = 6;
        const out = Math.max(m - k.x, k.x - (cols - m), m - k.y, k.y - (rows - m), 0);
        if (out > 0) turn += angDiff(k.a, Math.atan2(rows / 2 - k.y, cols / 2 - k.x)) * Math.min(1, out / m) * 2.5;
        let best: Food | undefined, bd = 45;
        for (const f of food) {
          const d = Math.hypot(f.x - k.x, f.y - k.y);
          if (d < bd) { bd = d; best = f; }
        }
        if (best) { turn += angDiff(k.a, Math.atan2(best.y - k.y, best.x - k.x)) * 2.2; boost = 1.5; }
        if (cursor.on) {
          const dx = k.x - cursor.x, dy = k.y - cursor.y, d = Math.hypot(dx, dy);
          if (d < 8) { turn += angDiff(k.a, Math.atan2(dy, dx)) * (1 - d / 8) * 3.5; boost += (1 - d / 8) * 0.8; }
        }
        turn = Math.max(-1.4, Math.min(1.4, turn));
        k.a += turn * dt;
        const v = k.sp * speed * boost;
        k.x += Math.cos(k.a) * v * dt;
        k.y += Math.sin(k.a) * v * dt;
        k.ph += dt * (2.2 + v * 0.9);
        const s = k.spine;
        s[0].x = k.x; s[0].y = k.y;
        for (let i = 1; i < s.length; i++) { // rope: each segment stays one cell from the one before
          const dx = s[i].x - s[i - 1].x, dy = s[i].y - s[i - 1].y, d = Math.hypot(dx, dy) || 1;
          s[i].x = s[i - 1].x + dx / d;
          s[i].y = s[i - 1].y + dy / d;
        }
      }
      food = food.filter((f) => t - f.born < 30 && !koi.some((k) => Math.hypot(f.x - k.x, f.y - k.y) < 2.2));
      sync();
    };

    const draw = () => {
      const pal = PAL[pondStats.palette].map((c, i) => (light && LIGHT_FIX[i] ? LIGHT_FIX[i] : c));
      const type = new Uint8Array(cols * rows);
      const glyph = new Uint8Array(cols * rows);
      const mark = new Uint8Array(cols * rows);
      const at = (cx: number, cy: number) => (cx >= 0 && cy >= 0 && cx < cols && cy < rows ? cy * cols + cx : -1);
      const put = (cx: number, cy: number, ty: number, ch: string, over = true) => {
        const j = at(cx, cy);
        if (j < 0 || (!over && type[j])) return;
        type[j] = ty; glyph[j] = ch.charCodeAt(0) || 0;
      };
      const putMark = (x: number, y: number, ch: string) => {
        const j = at(Math.floor(x), Math.floor(y));
        if (j >= 0 && !mark[j]) mark[j] = ch.charCodeAt(0);
      };
      const BODY = "vw~n";

      for (const k of koi) {
        const n = k.spine.length;
        const q = k.spine.map((p, i) => { // tangent (towards head), normal, tail sway
          const a = k.spine[Math.max(0, i - 1)], b = k.spine[Math.min(n - 1, i + 1)];
          let tx = a.x - b.x, ty = a.y - b.y;
          const d = Math.hypot(tx, ty) || 1;
          tx /= d; ty /= d;
          const u = i / (n - 1);
          const o = Math.sin(k.ph - u * 4.2) * k.W * 0.45 * Math.pow(u, 1.3);
          return { x: p.x - ty * o, y: p.y + tx * o, tx, ty, u };
        });
        const pad = k.W * 1.3 + 2;
        let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
        for (const p of q) { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); }
        for (let cy = Math.floor(y0 - pad); cy <= Math.ceil(y1 + pad); cy++) {
          for (let cx = Math.floor(x0 - pad); cx <= Math.ceil(x1 + pad); cx++) {
            if (at(cx, cy) < 0) continue;
            const px = cx + 0.5, py = cy + 0.5;
            let bi = 0, bd = Infinity;
            for (let i = 0; i < n; i++) {
              const d = (px - q[i].x) ** 2 + (py - q[i].y) ** 2;
              if (d < bd) { bd = d; bi = i; }
            }
            const c = q[bi], u = c.u, hw = halfWidth(u, k.W), d = Math.sqrt(bd);
            if (d > hw) continue;
            const s = (px - c.x) * -c.ty + (py - c.y) * c.tx; // signed side offset
            const tt = d / hw;
            const h = hash(bi * 7 + Math.round(s) * 13 + k.seed);
            if (u > 0.8) { // tail fin: airy
              if (((cx + cy) & 1) && tt > 0.55) continue;
              put(cx, cy, 9, h > 0.6 ? "." : "");
            } else if (tt > 0.88 && u > 0.12) {
              put(cx, cy, 1, ".");
            } else {
              const v = Math.sin(u * 10 + k.seed) + Math.sin(s * 0.8 + u * 5 + k.seed * 2);
              const ty = u < 0.16 ? (h > 0.5 ? 3 : 2)
                : v > 1.5 ? 7 : v > 0.95 ? 6 : v > 0.4 ? 5 : v > 0.2 ? 10 : v < -1.2 ? 4 : h < 0.25 ? 3 : 2;
              put(cx, cy, ty, ty === 10 ? "" : BODY[Math.floor(hash(h * 91 + bi) * 4)]);
            }
          }
        }
        // pectoral + pelvic fins
        for (const [fu, fl] of [[0.26, Math.max(2, Math.round(k.W * 0.7))], [0.55, Math.max(1, Math.round(k.W * 0.4))]] as const) {
          const i = Math.round(fu * (n - 1)), c = q[i], hw = halfWidth(c.u, k.W);
          for (const side of [-1, 1]) {
            for (let j = 1; j <= fl; j++) {
              const bx = c.x + -c.ty * side * (hw + j * 0.9) - c.tx * j * 0.8;
              const by = c.y + c.tx * side * (hw + j * 0.9) - c.ty * j * 0.8;
              put(Math.floor(bx), Math.floor(by), 9, ".", false);
            }
          }
        }
        // eyes
        const e = q[Math.max(1, Math.round(n * 0.1))], ehw = halfWidth(e.u, k.W);
        for (const side of [-1, 1]) put(Math.floor(e.x + -e.ty * side * ehw * 0.55), Math.floor(e.y + e.tx * side * ehw * 0.55), 8, "o");
        // whiskers and tail ripples (ascii only)
        const hd = q[0], tl = q[n - 1];
        for (const side of [-1, 1]) {
          putMark(hd.x + hd.tx * 2.4 + -hd.ty * side * 1.8, hd.y + hd.ty * 2.4 + hd.tx * side * 1.8, side < 0 ? "/" : "\\");
          putMark(tl.x - tl.tx * 3 + -tl.ty * side * 1.5, tl.y - tl.ty * 3 + tl.tx * side * 1.5, "-");
        }
      }
      for (const f of food) put(Math.floor(f.x), Math.floor(f.y), 11, t - f.born < 1 ? "*" : ":");

      ctx.clearRect(0, 0, W0, H0);
      ctx.font = `${Math.round(cell * 0.62)}px ui-monospace, Menlo, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const gap = cell > 12 ? 2 : 1;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const j = y * cols + x, ty = type[j];
          if (ty) {
            ctx.fillStyle = pal[ty];
            ctx.fillRect(x * cell + gap / 2, y * cell + gap / 2, cell - gap, cell - gap);
            if (glyph[j]) {
              ctx.fillStyle = ty === 1 || ty === 9 ? "rgba(150,160,190,0.35)" : ty === 8 ? "rgba(140,170,255,0.9)" : "rgba(255,255,255,0.34)";
              ctx.fillText(String.fromCharCode(glyph[j]), x * cell + cell / 2, y * cell + cell / 2 + 1);
            }
          } else if (mark[j]) {
            ctx.fillStyle = light ? "rgba(60,70,100,0.5)" : "rgba(160,170,200,0.5)";
            ctx.fillText(String.fromCharCode(mark[j]), x * cell + cell / 2, y * cell + cell / 2);
          }
        }
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 33) return; // ~30fps
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (!pondStats.paused) step(dt);
      draw();
    };

    const drop = (x: number, y: number) => { food.push({ x, y, born: t }); sync(); if (pondStats.paused) draw(); };
    const onMsg = (e: Event) => {
      const m = (e as CustomEvent<PondMsg>).detail;
      switch (m.type) {
        case "koi": {
          const target = Math.max(0, Math.min(MAX_KOI, m.set ?? koi.length + (m.delta ?? 0)));
          while (koi.length < target) koi.push(spawn(12 + Math.random() * 18));
          koi.length = target;
          break;
        }
        case "feed":
          for (let i = 0; i < (m.n ?? 3); i++) food.push({ x: 4 + Math.random() * (cols - 8), y: 4 + Math.random() * (rows - 8), born: t });
          break;
        case "pause": pondStats.paused = true; break;
        case "play": pondStats.paused = false; break;
        case "toggle": pondStats.paused = !pondStats.paused; break;
        case "speed": pondStats.speed = Math.max(0.2, Math.min(3, m.value)); break;
        case "palette": {
          const i = PALETTES.indexOf(pondStats.palette);
          pondStats.palette = m.name ?? PALETTES[(i + 1) % PALETTES.length];
          break;
        }
        case "grid": {
          const on = m.on ?? !pondStats.grid;
          pondStats.grid = on;
          document.body.classList.toggle("no-grid", !on);
          break;
        }
        case "scatter":
          for (const k of koi) k.a = Math.random() * Math.PI * 2;
          break;
        case "reset": reset(); pondStats.speed = 1; break;
      }
      sync();
      emit();
      if (pondStats.paused) draw();
    };
    const onMove = (e: PointerEvent) => { cursor = { x: e.clientX / cell, y: e.clientY / cell, on: true }; };
    const onLeave = () => { cursor.on = false; };
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.("a,button,input,summary,label,.card,.cmdbar,.topbar,.tile")) return;
      drop(e.clientX / cell, e.clientY / cell);
    };

    resize();
    if (reduce) for (let i = 0; i < 200; i++) step(0.05); // a settled, still pond
    const ro = new ResizeObserver(() => { resize(); if (pondStats.paused) draw(); });
    ro.observe(canvas);
    emit();
    raf = requestAnimationFrame(frame);
    globalThis.addEventListener("pond", onMsg);
    globalThis.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    globalThis.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      globalThis.removeEventListener("pond", onMsg);
      globalThis.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      globalThis.removeEventListener("click", onClick);
    };
  }, [theme]);

  return <canvas ref={ref} className="pond" aria-hidden="true" />;
}

/** Bottom-left counters: "koi 07  food 00" plus a pause toggle. */
export function PondHud() {
  const [, bump] = useState(0);
  useEffect(() => {
    const on = () => bump((n) => n + 1);
    globalThis.addEventListener("pondstats", on);
    return () => globalThis.removeEventListener("pondstats", on);
  }, []);
  const two = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="hud" aria-label="Pond status">
      <span>koi <i>{two(pondStats.koi)}</i></span>
      <span>food <i>{two(pondStats.food)}</i></span>
      <button type="button" className="hud__btn" aria-pressed={pondStats.paused} onClick={() => pond({ type: "toggle" })}>
        {pondStats.paused ? "play" : "pause"}
      </button>
    </div>
  );
}

export default Pond;

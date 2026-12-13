import { useEffect, useRef } from "react";
import { useTheme } from "../utils/theme.ts";

/**
 * Original full-screen (fixed) ASCII-aquarium background (canvas): a few fish drift across a grid of letters, bubbles rise.
 * Inspired by JIN2's "Goldfish" (@jin_22ee); the code is our own, nothing is copied from it.
 * Brightness per cell -> denser letter. Paused off-screen / hidden tab; one still frame under reduced motion.
 */
const RAMP = " .:-=+*%#@";
const CELL = 14;
const FISH = [ // y: 0..1 height, s: size in cells, v: cells/second, p: phase
  { y: 0.1, s: 6, v: 2.4, p: 3.3 },
  { y: 0.28, s: 7, v: 3.2, p: 0 },
  { y: 0.52, s: 10, v: 2.2, p: 2.1 },
  { y: 0.7, s: 5, v: 4.6, p: 4.3 },
  { y: 0.4, s: 4, v: 1.6, p: 1.2 },
  { y: 0.82, s: 8, v: 2.8, p: 5.5 },
  { y: 0.92, s: 5, v: 3.8, p: 0.7 },
  { y: 0.2, s: 4, v: 1.9, p: 6.1 },
  { y: 0.62, s: 6, v: 1.4, p: 2.9 },
];

function AsciiFish({ paused = false }: { paused?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const theme = useTheme(); // redraw (and re-pick colours) when it changes

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = paused || globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let cols = 0, rows = 0, raf = 0, last = 0, visible = true;
    const bubbles = Array.from({ length: 14 }, (_, i) => ({ x: (i * 0.071 + 0.03) % 1, y: (i * 0.37) % 1, v: 0.04 + (i % 5) * 0.012 }));

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = Math.min(globalThis.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / (CELL * 0.62));
      rows = Math.ceil(height / CELL);
    };

    const draw = (t: number) => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      const light = document.body.classList.contains("light");
      ctx.clearRect(0, 0, w, h);
      ctx.font = `${CELL}px ui-monospace, Menlo, monospace`;
      ctx.textBaseline = "top";
      const light01 = new Float32Array(cols * rows);
      const hit = (cx: number, cy: number, v: number) => {
        if (cx >= 0 && cy >= 0 && cx < cols && cy < rows) light01[cy * cols + cx] = Math.max(light01[cy * cols + cx], v);
      };

      for (const f of FISH) {
        const span = cols + f.s * 4;
        const fx = ((t * f.v + f.p * 9) % span) - f.s * 2;          // swims left -> right
        const fy = f.y * rows + Math.sin(t * 0.7 + f.p) * 2.5;
        const tail = Math.sin(t * 6 * (f.v / 3) + f.p) * 0.35;
        for (let dy = -f.s * 0.5; dy <= f.s * 0.5; dy++) {
          for (let dx = -f.s * 1.2; dx <= f.s * 1.2; dx++) {
            const bx = dx / f.s, by = dy / (f.s * 0.45);
            const body = 1 - (bx * bx) / 0.9 - by * by;               // ellipse body
            const tx = (-bx - 0.8) / 0.4, ty = by + tail * tx;       // tail: widens away from the body
            const inTail = tx > 0 && tx < 1 && Math.abs(ty) < 0.25 + tx * 0.9 && !(tx > 0.55 && Math.abs(ty) < (tx - 0.55) * 1.1); // fork notch
            let v = 0;
            if (body > 0) v = 0.35 + body * 0.5 + (by < -0.2 ? 0.15 : 0) + (Math.abs(body - 0.12) < 0.06 ? 0.25 : 0);
            else if (inTail) v = 0.3 + (1 - tx) * 0.3;
            if (bx > 0.55 && bx < 0.7 && Math.abs(by + 0.25) < 0.18) v = 1; // eye
            if (v > 0) hit(Math.round(fx + dx), Math.round(fy + dy), Math.min(v, 1));
          }
        }
      }
      for (const b of bubbles) {
        const by = ((b.y - t * b.v) % 1 + 1) % 1;
        hit(Math.round(b.x * cols + Math.sin(t + b.x * 20)), Math.round(by * rows), 0.5);
      }

      const cw = CELL * 0.62;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const v = light01[y * cols + x];
          if (v <= 0) continue;
          const ch = RAMP[Math.min(RAMP.length - 1, Math.floor(v * RAMP.length))];
          // gold body, mint highlights; alpha stays low so text on top reads
          const tint = v > 0.85 ? "61,242,168" : light ? "200,110,0" : "255,176,103";
          ctx.fillStyle = `rgba(${tint},${v * 0.1})`; // faint tile behind the letter, like pixel koi
          ctx.fillRect(x * cw, y * CELL, cw - 1, CELL - 1);
          ctx.fillStyle = v > 0.85
            ? (light ? `rgba(0,140,90,${v * 0.5})` : `rgba(61,242,168,${v * 0.55})`)
            : (light ? `rgba(200,110,0,${v * 0.45})` : `rgba(255,176,103,${v * 0.5})`);
          ctx.fillText(ch, x * cw, y * CELL);
        }
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || now - last < 66) return; // ~15fps is plenty for letters
      last = now;
      draw(now / 1000);
    };

    resize();
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw(8); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    if (reduce) draw(8);
    else raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [paused, theme]);

  return <canvas ref={ref} className="fish" aria-hidden="true" />;
}

export default AsciiFish;

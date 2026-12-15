"use client";
import {
  __toESM,
  require_react
} from "./chunk-NUR6CDWD.js";

// node_modules/.deno/ascii-reveal@0.3.0/node_modules/ascii-reveal/dist/index.js
var Mt = __toESM(require_react());
var import_react = __toESM(require_react());
var import_react2 = __toESM(require_react());
var ve = { decode: { ramp: " .:-=+*#%@", scramble: "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*+=?/", mode: "ramp", color: "mono", cells: [24, 16, 11, 8, 6], tick: 60 }, dither: { ramp: " ░▒▓█", scramble: "░▒▓█", mode: "ramp", color: "source", cells: [20, 14, 10, 7, 5], tick: 85 }, terminal: { ramp: " .-:=+*#", scramble: "01<>/\\{}[]|_=+-;:", mode: "random", color: "mono", cells: [22, 15, 10, 7, 6], tick: 40, cursor: "█" }, blueprint: { ramp: " ·-+=x#", scramble: "+-/\\|x·", mode: "random", color: "accent", cells: [26, 18, 13, 9, 7], tick: 95, accentGlyphs: true } };
function fe(e) {
  return e ? typeof e == "string" ? ve[e] ?? ve.decode : e : ve.decode;
}
var Q = (e, t = 0, s = 1) => e < t ? t : e > s ? s : e;
var Ve = (e) => 1 - Math.pow(1 - Q(e), 3);
var ze = (e) => (e = Q(e), e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2);
function K(e, t, s) {
  let n = Math.imul(e | 0, 668265261) ^ Math.imul((t | 0) + 2654435769 | 0, 2246822507) ^ Math.imul((s | 0) + 1663821227 | 0, 3266489909);
  return n ^= n >>> 15, n = Math.imul(n, 739982445), n ^= n >>> 12, n = Math.imul(n, 695872825), n ^= n >>> 15, (n >>> 0) / 4294967296;
}
var Z = () => typeof window < "u" && typeof document < "u";
var qe = () => Math.min(Z() && window.devicePixelRatio || 1, 2);
var le = () => Z() && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function pe(e) {
  if (!e) return null;
  if (e = e.trim(), e[0] === "#") {
    let n = e.slice(1);
    (n.length === 3 || n.length === 4) && (n = n.split("").map((r) => r + r).join(""));
    let a = parseInt(n.slice(0, 6), 16), o = n.length === 8 ? parseInt(n.slice(6, 8), 16) / 255 : 1;
    return [a >> 16 & 255, a >> 8 & 255, a & 255, o];
  }
  let t = e.match(/^(rgba?|color)\(([^)]*)\)/i);
  if (!t) return null;
  let s = t[2].replace(/srgb/i, "").split(/[\s,/]+/).filter(Boolean).map(parseFloat);
  return t[1].toLowerCase() === "color" ? [s[0] * 255, s[1] * 255, s[2] * 255, s[3] ?? 1] : [s[0], s[1], s[2], s[3] ?? 1];
}
function U(e) {
  e && (e.width = 0, e.height = 0, e.remove());
}
var re = Math.PI * 2;
function Ke(e, t) {
  e.save(), e.globalCompositeOperation = "destination-out", e.fillStyle = "#000", t(), e.restore();
}
function it(e, t = 2.8, s = 0) {
  let n = (e + s) % t / t, a = Math.abs(n - 0.97) / 0.025;
  return a >= 1 ? 1 : a;
}
var kt = (e, t, s, n, a) => {
  let o = Math.min(t * 0.78, s * 0.95), r = t / 2 + Math.sin(n * 0.9) * o * 0.03, i = s * 0.56 + Math.sin(n * 1.7) * s * 0.07;
  e.strokeStyle = a, e.fillStyle = a, e.lineCap = "round", e.lineJoin = "round", e.lineWidth = Math.max(1, o * 0.012), e.beginPath(), e.moveTo(t / 2, 0), e.lineTo(r, i - o * 0.16), e.stroke(), e.lineWidth = Math.max(2, o * 0.045);
  let l = [-0.95, -0.4, 0.15, 0.6];
  for (let h of [-1, 1]) for (let g = 0; g < 4; g++) {
    let f = Math.sin(n * 7.5 + g * 1.4 + (h > 0 ? 0.8 : 0)) * 0.1, u = l[g] + f, m = r + h * o * 0.05, p = i - o * 0.03 + g * o * 0.02, b = m + h * Math.cos(u - 0.55) * o * 0.26, w = p + Math.sin(u - 0.55) * o * 0.26, k = b + h * Math.cos(u + 0.75) * o * 0.24, v = w + Math.sin(u + 0.75) * o * 0.24;
    e.beginPath(), e.moveTo(m, p), e.quadraticCurveTo(b, w - o * 0.03, b, w), e.quadraticCurveTo(b + h * o * 0.02, w, k, v), e.stroke();
  }
  e.beginPath(), e.ellipse(r, i + o * 0.09, o * 0.14, o * 0.165, 0, 0, re), e.fill(), e.beginPath(), e.arc(r, i - o * 0.075, o * 0.088, 0, re), e.fill();
  let c = it(n, 3.1);
  Ke(e, () => {
    for (let h of [-1, 1]) e.beginPath(), e.ellipse(r + h * o * 0.03, i - o * 0.08, o * 0.02, o * 0.02 * c + 0.01, 0, 0, re), e.fill();
    e.beginPath(), e.moveTo(r - o * 0.035, i + o * 0.04), e.lineTo(r + o * 0.035, i + o * 0.04), e.lineTo(r - o * 0.035, i + o * 0.14), e.lineTo(r + o * 0.035, i + o * 0.14), e.closePath(), e.fill();
  });
};
var Rt = (e, t, s, n, a) => {
  let o = Math.min(t * 0.85, s * 0.95), r = t / 2 + Math.sin(n * 0.8) * t * 0.12, i = s * 0.5 - o * 0.48 + Math.sin(n * 1.6) * o * 0.05, l = o * 0.3;
  e.save(), e.translate(r, i + o * 0.5), e.rotate(Math.sin(n * 0.8) * 0.08), e.translate(-r, -(i + o * 0.5)), e.fillStyle = a, e.beginPath(), e.moveTo(r - l, i + l), e.arc(r, i + l, l, Math.PI, 0), e.lineTo(r + l, i + o * 0.86);
  let c = 4;
  for (let g = c; g >= 0; g--) {
    let f = r - l + 2 * l * g / c, u = i + o * 0.86 + Math.sin(n * 4 + g * 1.7) * o * 0.035 + (g % 2 ? o * 0.06 : 0);
    e.lineTo(f, u);
  }
  e.closePath(), e.fill();
  let h = it(n, 2.6, 0.7);
  Ke(e, () => {
    for (let g of [-1, 1]) e.beginPath(), e.ellipse(r + g * l * 0.36, i + l * 0.95, l * 0.13, l * 0.2 * h + 0.5, 0, 0, re), e.fill();
    e.beginPath(), e.ellipse(r, i + l * 1.45, l * 0.12, l * (0.14 + 0.05 * Math.sin(n * 3)), 0, 0, re), e.fill();
  }), e.restore();
};
var St = (e, t, s, n) => {
  let a = Math.min(t * 0.9, s * 1.05), o = t / 2, r = s * 0.55 + Math.sin(n * 2.2) * a * 0.015, i = a * 0.42, l = a * 0.32;
  e.save(), e.translate(o, r), e.rotate(Math.sin(n * 1.1) * 0.04), e.translate(-o, -r), e.fillStyle = "#6d7d3a", e.beginPath(), e.moveTo(o - a * 0.04, r - l * 0.95), e.quadraticCurveTo(o - a * 0.02, r - l * 1.35, o + a * 0.07, r - l * 1.42), e.lineTo(o + a * 0.06, r - l * 1.28), e.quadraticCurveTo(o + a * 0.03, r - l * 1.15, o + a * 0.04, r - l * 0.92), e.closePath(), e.fill();
  let c = [-0.62, -0.3, 0.3, 0.62, 0];
  for (let m of c) {
    let p = e.createRadialGradient(o + m * i * 0.6, r - l * 0.3, l * 0.1, o + m * i * 0.6, r, l * 1.1);
    p.addColorStop(0, "#ffab52"), p.addColorStop(1, "#d8641f"), e.fillStyle = p, e.beginPath(), e.ellipse(o + m * i * 0.62, r, i * (m === 0 ? 0.46 : 0.42), l, 0, 0, re), e.fill();
  }
  let h = 0.72 + 0.28 * Math.abs(Math.sin(n * 9) * Math.sin(n * 5.3 + 1));
  e.fillStyle = `rgba(255, 214, 120, ${h})`;
  let g = (m) => {
    e.beginPath(), e.moveTo(o + m * i * 0.18, r - l * 0.12), e.lineTo(o + m * i * 0.48, r - l * 0.12), e.lineTo(o + m * i * 0.33, r - l * 0.52), e.closePath(), e.fill();
  };
  g(-1), g(1), e.beginPath();
  let f = r + l * 0.22;
  e.moveTo(o - i * 0.55, f);
  let u = 6;
  for (let m = 0; m <= u; m++) {
    let p = o - i * 0.55 + i * 1.1 * m / u;
    e.lineTo(p, f + (m % 2 ? l * 0.12 : 0));
  }
  e.quadraticCurveTo(o, f + l * 0.62, o - i * 0.55, f), e.fill(), e.restore();
};
var Ct = (e, t, s, n, a) => {
  let o = Math.min(t * 0.9, s * 1.5), r = t / 2 + Math.sin(n * 0.7) * t * 0.12, i = s * 0.5 + Math.sin(n * 1.4) * s * 0.1, l = Math.sin(n * 8);
  e.fillStyle = a;
  for (let c of [-1, 1]) {
    let h = l * o * 0.16, g = r + c * o * 0.06, f = i - o * 0.05, u = r + c * o * 0.26, m = i - o * 0.16 - h * 0.6, p = r + c * o * 0.5, b = i - o * 0.06 - h;
    e.beginPath(), e.moveTo(g, f), e.quadraticCurveTo(r + c * o * 0.14, m - o * 0.02, u, m), e.quadraticCurveTo(r + c * o * 0.4, m - o * 0.01, p, b), e.quadraticCurveTo(r + c * o * 0.43, b + o * 0.1, r + c * o * 0.38, b + o * 0.17), e.quadraticCurveTo(r + c * o * 0.32, b + o * 0.1, r + c * o * 0.26, i + o * 0.12 - h * 0.4), e.quadraticCurveTo(r + c * o * 0.2, i + o * 0.04 - h * 0.3, r + c * o * 0.13, i + o * 0.15 - h * 0.2), e.quadraticCurveTo(r + c * o * 0.1, i + o * 0.07, r + c * o * 0.04, i + o * 0.08), e.closePath(), e.fill();
  }
  e.beginPath(), e.ellipse(r, i + o * 0.02, o * 0.065, o * 0.11, 0, 0, re), e.fill(), e.beginPath(), e.arc(r, i - o * 0.09, o * 0.05, 0, re), e.fill();
  for (let c of [-1, 1]) e.beginPath(), e.moveTo(r + c * o * 0.015, i - o * 0.12), e.lineTo(r + c * o * 0.045, i - o * 0.2), e.lineTo(r + c * o * 0.055, i - o * 0.1), e.closePath(), e.fill();
  Ke(e, () => {
    for (let c of [-1, 1]) e.beginPath(), e.arc(r + c * o * 0.02, i - o * 0.095, o * 0.012, 0, re), e.fill();
  });
};
var we = { spider: kt, ghost: Rt, pumpkin: St, bat: Ct };
function Ae(e) {
  let t = new Image();
  return t.decoding = "async", t.src = e.trim().startsWith("<") ? "data:image/svg+xml;charset=utf-8," + encodeURIComponent(e) : e, (s, n, a, o) => {
    if (!t.complete || !t.naturalWidth) return;
    let r = t.naturalWidth / t.naturalHeight, i = n * 0.8, l = i / r;
    l > a * 0.85 && (l = a * 0.85, i = l * r), s.drawImage(t, (n - i) / 2, (a - l) / 2 + Math.sin(o * 1.6) * a * 0.04, i, l);
  };
}
var Lt = { fast: { vel: 3.2, maxWave: 220, spread: (e) => Math.min(200, 40 + e * 4), char: [90, 110], media: 450, surface: 300, fade: 220, onSurface: 60 }, cinematic: { vel: 1.15, maxWave: 1 / 0, spread: (e) => Math.min(720, 90 + e * 13), char: [200, 240], media: 1150, surface: 720, fade: 420, onSurface: 140 } };
var de = "data-ar-t";
var Oe = "data-ar-m";
var Je = "data-ar-tc";
var Ee = "data-ar-s";
var ke = "data-ar-f";
var Ge = 'ui-monospace, "SF Mono", "Geist Mono", "JetBrains Mono", Menlo, Consolas, monospace';
var at = false;
function At() {
  if (at || !Z()) return;
  at = true;
  let e = document.createElement("style");
  e.setAttribute("data-ascii-reveal", ""), e.textContent = `
[${de}]{-webkit-text-fill-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important}
[${Je}]{background-image:none!important}
[${Oe}],[${Ee}],[${ke}]{opacity:var(--ar-o,0)!important}
[data-ar-pending]{visibility:hidden}
.ar-overlay{position:absolute;inset:0;pointer-events:none;z-index:2;overflow:visible}
.ar-overlay>canvas{position:absolute;pointer-events:none;display:block}`, document.head.appendChild(e);
}
var Xe = null;
var lt = false;
function Pt() {
  lt || !Z() || (lt = true, document.addEventListener("pointermove", (e) => Xe = { x: e.clientX, y: e.clientY }, { passive: true }), document.addEventListener("pointerdown", (e) => Xe = { x: e.clientX, y: e.clientY }, { passive: true }));
}
function Nt(e) {
  let t = { left: 0, top: 0, center: 50, right: 100, bottom: 100 }, s = (e || "50% 50%").trim().split(/\s+/), n = (r) => (i, l) => r ? r in t ? i * t[r] / 100 : r.endsWith("%") ? i * parseFloat(r) / 100 : r.endsWith("px") ? parseFloat(r) * l : i / 2 : i / 2, [a, o] = s;
  return (a === "top" || a === "bottom" || o === "left" || o === "right") && ([a, o] = [o, a]), [n(a), n(o)];
}
var ne = /* @__PURE__ */ new Set();
var se = /* @__PURE__ */ new Set();
var te = /* @__PURE__ */ new WeakMap();
var Ye = /* @__PURE__ */ new WeakMap();
var Te = 0;
var Pe = 0;
var xe = 0;
var mt = 0;
var ct = () => performance.now() < mt;
function dt(e, t) {
  let s = Ye.get(e);
  s || Ye.set(e, s = /* @__PURE__ */ new Map());
  let n = (s.get(t) || 0) + 1;
  if (s.set(t, n), n === 1 && (e.setAttribute(t, ""), t === de)) {
    let a = getComputedStyle(e);
    (a.backgroundClip || a.webkitBackgroundClip || "").includes("text") && e.setAttribute(Je, "");
  }
}
function me(e, t) {
  let s = Ye.get(e);
  if (!s) return;
  let n = (s.get(t) || 0) - 1;
  if (n > 0) return void s.set(t, n);
  s.delete(t), e.removeAttribute(t), t === de && e.removeAttribute(Je), t !== de && !e.hasAttribute(Oe) && !e.hasAttribute(Ee) && !e.hasAttribute(ke) && e.style.removeProperty("--ar-o");
}
function je() {
  Te || (Pe = 0, Te = requestAnimationFrame(pt));
}
var ft = -1 / 0;
if (Z()) {
  let e = () => ft = performance.now();
  for (let t of ["scroll", "touchmove", "wheel"]) window.addEventListener(t, e, { passive: true, capture: true });
}
function pt() {
  Te = requestAnimationFrame(pt);
  try {
    Ot();
  } catch (e) {
    for (let t of Array.from(ne)) try {
      Ne(t);
    } catch {
      ne.delete(t), t.resolve();
    }
    for (let t of Array.from(se)) U(t.canvas);
    se.clear(), typeof console < "u" && console.error("[ascii-reveal]", e);
  }
  !ne.size && !se.size && (cancelAnimationFrame(Te), Te = 0);
}
function Ot() {
  let e = performance.now();
  if (Pe && ne.size) {
    let t = e - Pe;
    if (xe = t < 400 && e - ft > 250 && t > 45 ? xe + 1 : Math.max(0, xe - 1), xe >= 8) {
      let n = false;
      for (let a of Array.from(ne)) a.ctrl.opts.fallback !== false && (Ne(a), n = true);
      n && (mt = performance.now() + 4e3), xe = 0;
    }
  }
  Pe = e;
  for (let t of Array.from(ne)) {
    if (!t.live) continue;
    let s = e - t.start;
    if (s < 0) continue;
    let n = t.layer, a = e - t.lastPaint >= 30;
    a && (t.lastPaint = e, n && n.lctx.clearRect(0, 0, n.live.width, n.live.height));
    let o = true;
    for (let r of t.targets) {
      if (te.get(r.key) !== t || t.baked.has(r)) continue;
      if (r.pending) {
        o = false;
        continue;
      }
      let i = s - r.offset;
      if (i < 0) {
        o = false, t.dir < 0 && r.text && r.render(r.dur, t.dir, a);
        continue;
      }
      let l = t.dir > 0 ? Math.min(i, r.dur) : Math.max(0, r.dur - i);
      r.render(l, t.dir, a), i < r.dur ? o = false : t.dir > 0 && r.text && n && (t.baked.add(r), r.bakeInto(n.bctx));
    }
    o && Ne(t);
  }
  for (let t of Array.from(se)) t.render(e) || se.delete(t);
}
function Ne(e) {
  var _a, _b;
  ne.delete(e);
  for (let t of e.targets) te.get(t.key) === e && (te.delete(t.key), e.dir > 0 && t.render(t.dur, 1, false), t.dispose(), e.dir > 0 ? me(t.holdEl, t.holdName) : e.ctrl.markHidden(t.holdEl, t.holdName));
  U((_a = e.layer) == null ? void 0 : _a.live), U((_b = e.layer) == null ? void 0 : _b.bake), e.ctrl.active(-1), e.resolve();
}
function It(e, t) {
  let s = te.get(t.key);
  if (s && s !== e) {
    let n = s.byKey.get(t.key);
    n && (n.dispose(), me(n.holdEl, n.holdName), s.baked.delete(n));
  }
  te.set(t.key, e), dt(t.holdEl, t.holdName);
}
function ge(e, t) {
  return getComputedStyle(e).getPropertyValue(t).trim();
}
function Ht(e) {
  let t = pe(ge(e, "--ascii-surface"));
  if (t) return [t[0], t[1], t[2]];
  let s = e.parentElement;
  for (; s; ) {
    let n = pe(getComputedStyle(s).backgroundColor);
    if (n && n[3] >= 0.5) return [n[0], n[1], n[2]];
    s = s.parentElement;
  }
  return [255, 255, 255];
}
var Ie = (e, t) => {
  let s = e.styles.get(t);
  return s || e.styles.set(t, s = getComputedStyle(t)), s;
};
function gt(e, t) {
  if (e.clips.has(t)) return e.clips.get(t);
  let s = null, n = t.parentElement;
  if (t !== e.root && n) {
    let a = Ie(e, t), o = /(hidden|auto|scroll|clip)/.test(a.overflowX + a.overflowY), r = e.root.contains(n) ? gt(e, n) : null;
    if (o) {
      let i = t.getBoundingClientRect();
      s = { x0: i.left - e.ox, y0: i.top - e.oy, x1: i.right - e.ox, y1: i.bottom - e.oy }, r && (s = { x0: Math.max(s.x0, r.x0), y0: Math.max(s.y0, r.y0), x1: Math.min(s.x1, r.x1), y1: Math.min(s.y1, r.y1) });
    } else s = r;
  }
  return e.clips.set(t, s), s;
}
var ut = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "INPUT", "SELECT", "OPTION", "TEMPLATE"]);
var ht = typeof Intl < "u" && "Segmenter" in Intl ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
function Ft(e) {
  if (ht) return Array.from(ht.segment(e));
  let t = [], s = 0;
  for (let n of e) t.push({ segment: n, index: s }), s += n.length;
  return t;
}
function $t(e, t, s) {
  return t === "uppercase" ? e.toUpperCase() : t === "lowercase" ? e.toLowerCase() : t === "capitalize" && s ? e.toUpperCase() : e;
}
function Dt(e, t, s, n) {
  var _a;
  let a = e.parentElement;
  if (!a) return null;
  let o = Ie(t, a);
  if (o.visibility === "hidden" || o.display === "none") return null;
  let r = e.nodeValue || "", i = document.createRange();
  i.selectNodeContents(e);
  let l = i.getBoundingClientRect(), c = t.region, h = l.left - t.ox, g = l.top - t.oy;
  if (h > c.x + c.w || g > c.y + c.h || h + l.width < c.x || g + l.height < c.y) return null;
  let f = gt(t, a), u = [], m = [], p = [], b = [], w = [], k = true;
  for (let { segment: y, index: D } of Ft(r)) {
    let z = /^\s+$/.test(y);
    if (!z) {
      i.setStart(e, D), i.setEnd(e, D + y.length);
      let V = i.getBoundingClientRect();
      if (V.width || V.height) {
        let q = V.left - t.ox, W = V.top - t.oy, T = q + V.width > c.x && W + V.height > c.y && q < c.x + c.w && W < c.y + c.h, G = !f || q + V.width > f.x0 && q < f.x1 && W + V.height > f.y0 && W < f.y1;
        T && G && (u.push(q), m.push(W), p.push(V.width), b.push(V.height), w.push($t(y, o.textTransform, k)));
      }
    }
    k = z;
  }
  (_a = i.detach) == null ? void 0 : _a.call(i);
  let v = w.length;
  if (!v) return null;
  let S = t.preset, C = t.timing, N = t.scale, E = C.spread(v) * N, B = new Float32Array(v), F = new Float32Array(v), Y = new Float32Array(v), L = 1;
  for (let y = 0; y < v; y++) B[y] = y / v * E * 0.72 + K(y, s, 1) * E * 0.28, F[y] = B[y] + (C.char[0] + K(y, s, 2) * C.char[1]) * N, Y[y] = K(y, s, 3) * 1e3, F[y] > L && (L = F[y]);
  let x = !!a.closest("[data-ascii-digits]") || /^[\d.,%:+\-\s€$£¥]+$/.test(r.trim()), A = x ? "0123456789" : S.scramble, d = o.color, M = pe(d);
  (!M || M[3] === 0) && (d = getComputedStyle(t.root).color);
  let H = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`, P = `400 ${o.fontSize} ${t.font}`, O = S.accentGlyphs && t.accent ? t.accent : t.glyph || d, $ = S.accentGlyphs && t.accent ? 0.9 : t.glyph ? 1 : 0.5, _ = pe(d) || [128, 128, 128, 1], R = t.flash, J = 420, j = 0, oe = (y, D, z, V) => {
    let q = V.dpr;
    y.save(), y.setTransform(q, 0, 0, q, -V.x * q, -V.y * q), f && (y.beginPath(), y.rect(f.x0, f.y0, f.x1 - f.x0, f.y1 - f.y0), y.clip()), y.font = P, y.textAlign = "center", y.textBaseline = "middle", y.fillStyle = O, y.globalAlpha = $;
    let W = false;
    for (let T = 0; T < v; T++) {
      if (D < B[T]) continue;
      if (D >= F[T]) {
        W = true;
        continue;
      }
      let G = (D - B[T]) / (F[T] - B[T]), X = Math.floor((D + Y[T]) / S.tick), be;
      if (S.cursor && G < 0.2) {
        y.fillStyle = t.accent || d, y.globalAlpha = 1, y.fillText(S.cursor, u[T] + p[T] / 2, m[T] + b[T] * 0.48), y.fillStyle = O, y.globalAlpha = $;
        continue;
      } else if (S.mode === "ramp" && !x && G < 0.7) {
        let Me = S.ramp.length, st = 1 + Math.floor(G / 0.7 * (Me - 1));
        K(T, X, 5) < 0.35 && (st += K(T, X, 6) < 0.5 ? -1 : 1), be = S.ramp[Q(st, 1, Me - 1)];
      } else be = A[Math.floor(K(T, X, 7) * A.length)];
      y.fillText(be, u[T] + p[T] / 2, m[T] + b[T] * 0.48);
    }
    if (W) {
      y.font = H, y.textAlign = "left", y.textBaseline = "alphabetic", y.globalAlpha = 1, y.fillStyle = d;
      for (let T = 0; T < v; T++) if (!(D < F[T])) {
        if (R && z > 0) {
          let G = 1 - Q((D - F[T]) / J);
          if (G > 0) {
            let X = (be, Me) => Math.round(Me + (be - Me) * G);
            y.fillStyle = `rgb(${X(R[0], _[0])},${X(R[1], _[1])},${X(R[2], _[2])})`, y.fillText(w[T], u[T], m[T] + j), y.fillStyle = d;
            continue;
          }
        }
        y.fillText(w[T], u[T], m[T] + j);
      }
    }
    y.restore();
  }, I = null;
  return { key: e, holdEl: a, holdName: de, text: true, cx: l.left + l.width / 2, cy: l.top + l.height / 2, offset: 0, dur: L, rect: { x: h, y: g, w: l.width, h: l.height }, init() {
    I = n();
    let y = I.lctx;
    y.save(), y.font = H;
    let D = y.measureText("Hg"), z = D.fontBoundingBoxAscent ?? D.actualBoundingBoxAscent, V = D.fontBoundingBoxDescent ?? D.actualBoundingBoxDescent;
    y.restore(), j = (b[0] - (z + V)) / 2 + z;
  }, render(y, D, z) {
    I && z && oe(I.lctx, y, D, I);
  }, bakeInto(y) {
    I && oe(y, L + 1e4, 1, I);
  }, dispose() {
    I = null;
  } };
}
var ee = 0;
var ce = 0;
var ue = 0;
var he = 0;
function Bt(e, t, s) {
  let n = e.getBoundingClientRect();
  if (n.width < 2 || n.height < 2) return null;
  let a = t.region;
  if (n.left - t.ox > a.x + a.w || n.top - t.oy > a.y + a.h || n.right - t.ox < a.x || n.bottom - t.oy < a.y) return null;
  let o = Ie(t, e), r = t.dpr, i = Math.max(1, Math.round(n.width * r)), l = Math.max(1, Math.round(n.height * r)), c = n.left - t.ox, h = n.top - t.oy, g = t.preset, f = t.timing.media * t.scale, u = Q(Math.min(n.width, n.height) / 230, 0.4, 1), m = g.cells.map((d) => Math.max(3, d * u) * r), p = o.color, b = g.color === "mono" ? p : g.color === "accent" ? t.accent || p : null, w = Ht(e), k = (0.2126 * w[0] + 0.7152 * w[1] + 0.0722 * w[2]) / 255, v = (t.origin.x - n.left) * r, S = (t.origin.y - n.top) * r, C = Math.max(Math.hypot(v, S), Math.hypot(i - v, S), Math.hypot(v, l - S), Math.hypot(i - v, l - S)) || 1, N = null, E = null, B = m.map(() => null), F = o.borderTopLeftRadius, Y = Math.min(F.endsWith("%") ? parseFloat(F) / 100 * Math.min(i, l) : (parseFloat(F) || 0) * r, Math.min(i, l) / 2), L = (d, M) => {
    if (!E) {
      ee = 0.22 + 0.5 * K(d / (8 * r) | 0, M / (8 * r) | 0, 41), ce = ue = he = 128;
      return;
    }
    let H = d | 0, P = M | 0;
    H < 0 && (H = 0), P < 0 && (P = 0), H >= i && (H = i - 1), P >= l && (P = l - 1);
    let O = (P * i + H) * 4, $ = E[O + 3] / 255, _ = E[O] * $ + w[0] * (1 - $), R = E[O + 1] * $ + w[1] * (1 - $), J = E[O + 2] * $ + w[2] * (1 - $), j = (0.2126 * _ + 0.7152 * R + 0.0722 * J) / 255;
    ee = Math.abs(j - k) / Math.max(k, 1 - k), ce = _ | 0, ue = R | 0, he = J | 0;
  }, x = (d) => {
    let M = m[d], H = M * 0.62, P = Math.ceil(i / H), O = Math.ceil(l / M), $ = H / 3, _ = M / 3, R = 6 * r, J = [], j = [], oe = [], I = [], y = b ? null : [];
    for (let D = 0; D < O; D++) {
      let z = (D + 0.5) * M;
      for (let V = 0; V < P; V++) {
        let q = (V + 0.5) * H, W = -1, T = 0, G = 0, X = 0;
        L(q, z), ee > W && (W = ee, T = ce, G = ue, X = he), L(q - $, z - _), ee > W && (W = ee, T = ce, G = ue, X = he), L(q + $, z - _), ee > W && (W = ee, T = ce, G = ue, X = he), L(q - $, z + _), ee > W && (W = ee, T = ce, G = ue, X = he), L(q + $, z + _), ee > W && (W = ee, T = ce, G = ue, X = he), !(W < 0.04) && (J.push(q), j.push(z), I.push(W), oe.push(0.5 * K(q / R | 0, z / R | 0, 11) + 0.5 * (Math.hypot(q - v, z - S) / C)), y == null ? void 0 : y.push(`rgb(${T},${G},${X})`));
      }
    }
    return { ch: M, n: J.length, x: Float32Array.from(J), y: Float32Array.from(j), gate: Float32Array.from(oe), ink: Float32Array.from(I), color: y };
  }, A = (d) => e.style.setProperty("--ar-o", d.toFixed(3));
  return { key: e, holdEl: e, holdName: Oe, cx: n.left + n.width / 2, cy: n.top + n.height / 2, offset: 0, dur: f, rect: { x: c, y: h, w: n.width, h: n.height }, init(d) {
    N = s(), A(d > 0 ? 0 : 1);
  }, async ready() {
    e instanceof HTMLImageElement && !(e.complete && e.naturalWidth) && await Promise.race([e.decode().catch(() => {
    }), new Promise((d) => setTimeout(d, 900))]);
  }, prepare() {
    let d = null;
    try {
      d = document.createElement("canvas"), d.width = i, d.height = l;
      let M = d.getContext("2d", { willReadFrequently: true });
      if (e instanceof HTMLImageElement) {
        if (!e.naturalWidth) throw 0;
        let H = e.naturalWidth, P = e.naturalHeight;
        if (o.objectFit === "cover" || o.objectFit === "contain") {
          let O = o.objectFit === "cover" ? Math.max(i / H, l / P) : Math.min(i / H, l / P), [$, _] = Nt(o.objectPosition);
          M.drawImage(e, $(i - H * O, r), _(l - P * O, r), H * O, P * O);
        } else M.drawImage(e, 0, 0, i, l);
      } else if (e instanceof HTMLCanvasElement || e instanceof HTMLVideoElement) M.drawImage(e, 0, 0, i, l);
      else throw 0;
      E = M.getImageData(0, 0, i, l).data;
    } catch {
      E = null;
    } finally {
      U(d);
    }
  }, render(d, M, H) {
    let P = d / f;
    if (P >= 1) {
      A(1);
      return;
    }
    if (A(P < 0.68 ? 0 : ze((P - 0.68) / 0.32)), P <= 0 || !H || !N) return;
    let O = P < 0.74 ? 1 : 1 - Ve((P - 0.74) / 0.26), $ = Math.min(m.length - 1, Math.floor(P / 0.8 * m.length)), _ = B[$] || (B[$] = x($)), R = N.lctx;
    R.save(), R.setTransform(1, 0, 0, 1, (c - N.x) * N.dpr, (h - N.y) * N.dpr), R.beginPath(), Y > 0 && R.roundRect ? R.roundRect(0, 0, i, l, Y) : R.rect(0, 0, i, l), R.clip(), R.globalAlpha = O, R.font = `${Math.round(_.ch * 1.02)}px ${t.font}`, R.textAlign = "center", R.textBaseline = "middle", b && (R.fillStyle = b);
    let J = Math.floor(d / g.tick), j = P * 2.3, oe = g.ramp.length;
    for (let I = 0; I < _.n; I++) {
      if (_.gate[I] > j) continue;
      let y = _.ink[I];
      K(I, J, 3) < 0.16 && (y += (K(I, J, 77) - 0.5) * 0.35);
      let D = Math.round(Q(y * 1.15) * (oe - 1));
      D <= 0 || (_.color && (R.fillStyle = _.color[I]), R.fillText(g.ramp[D], _.x[I], _.y[I]));
    }
    R.restore();
  }, dispose() {
    N = null;
  } };
}
function _t(e, t, s) {
  let n = e.getBoundingClientRect();
  if (n.width < 2 || n.height < 2) return null;
  let a = t.region;
  if (n.left - t.ox > a.x + a.w || n.top - t.oy > a.y + a.h || n.right - t.ox < a.x || n.bottom - t.oy < a.y) return null;
  let o = Ie(t, e), r = t.dpr, i = Math.round(n.width * r), l = Math.round(n.height * r), c = n.left - t.ox, h = n.top - t.oy, g = t.timing.surface * t.scale, f = (t.origin.x - n.left) * r, u = (t.origin.y - n.top) * r, m = Math.max(Math.hypot(f, u), Math.hypot(i - f, u), Math.hypot(f, l - u), Math.hypot(i - f, l - u)) || 1, p = 14 * r, b = Math.ceil(i / p), w = Math.ceil(l / p), k = Math.min((parseFloat(o.borderTopLeftRadius) || 0) * r, Math.min(i, l) / 2), v = t.preset.accentGlyphs && t.accent ? t.accent : t.glyph || o.color, S = t.accent && t.preset.accentGlyphs ? t.accent : o.color, C = t.preset.accentGlyphs ? 0.75 : 0.86, N = t.glyph ? 0.9 : 0.45, E = null;
  return { key: e, holdEl: e, holdName: Ee, cx: n.left + n.width / 2, cy: n.top + n.height / 2, offset: 0, dur: g, rect: { x: c, y: h, w: n.width, h: n.height }, init() {
    E = s(), e.style.setProperty("--ar-o", "0");
  }, render(B, F, Y) {
    let L = B / g;
    if (e.style.setProperty("--ar-o", ze((L - 0.15) / 0.6).toFixed(3)), L >= 1 || L <= 0 || !Y || !E) return;
    let x = E.lctx;
    x.save(), x.setTransform(1, 0, 0, 1, (c - E.x) * E.dpr, (h - E.y) * E.dpr), x.fillStyle = v, x.font = `${Math.round(11 * r)}px ${t.font}`, x.textAlign = "center", x.textBaseline = "middle";
    for (let d = 0; d < w; d++) for (let M = 0; M < b; M++) {
      let H = (M + 0.5) * p, P = (d + 0.5) * p, O = 0.45 * K(M, d, 21) + 0.55 * (Math.hypot(H - f, P - u) / m), $ = (L - O * 0.55) / 0.32;
      $ <= 0 || $ >= 1 || (x.globalAlpha = Math.sin($ * Math.PI) * N, x.fillText(K(M, d, 22) > C ? "+" : "·", H, P));
    }
    let A = L < 0.12 ? L / 0.12 : L > 0.55 ? 1 - (L - 0.55) / 0.3 : 1;
    if (A > 0) {
      x.globalAlpha = Q(A) * 0.75, x.strokeStyle = S, x.lineWidth = 1.25 * r;
      let d = 0.75 * r, M = k + 10 * r;
      x.beginPath(), x.moveTo(d, M), x.arcTo(d, d, M, d, k), x.lineTo(M, d), x.moveTo(i - M, d), x.arcTo(i - d, d, i - d, M, k), x.lineTo(i - d, M), x.moveTo(i - d, l - M), x.arcTo(i - d, l - d, i - M, l - d, k), x.lineTo(i - M, l - d), x.moveTo(M, l - d), x.arcTo(d, l - d, d, l - M, k), x.lineTo(d, l - M), x.stroke();
    }
    x.restore();
  }, dispose() {
    E = null;
  } };
}
function Wt(e, t) {
  let s = e.getBoundingClientRect();
  if (!s.width && !s.height) return null;
  let n = t.timing.fade * t.scale;
  return { key: e, holdEl: e, holdName: ke, cx: s.left + s.width / 2, cy: s.top + s.height / 2, offset: 0, dur: n, init(a) {
    e.style.setProperty("--ar-o", a > 0 ? "0" : "1");
  }, render(a) {
    e.style.setProperty("--ar-o", Ve(a / n).toFixed(3));
  }, dispose() {
  } };
}
var Ue = class {
  constructor(t, s) {
    this.hidden = /* @__PURE__ */ new Map();
    this.lastRects = [];
    this.shimmerLoop = null;
    this.seed = Math.random() * 1e6 | 0;
    this.n = 0;
    this.destroyed = false;
    this.activeRuns = 0;
    this.ro = null;
    this.size = { w: 0, h: 0 };
    this.io = null;
    this.mascotCache = null;
    At(), Pt(), this.root = t, this.opts = { ...s }, getComputedStyle(t).position === "static" && (t.style.position = "relative"), this.ownOverlay = !s.overlay, this.overlay = s.overlay || document.createElement("div"), this.overlay.classList.add("ar-overlay"), this.overlay.setAttribute("aria-hidden", "true"), this.ownOverlay && t.appendChild(this.overlay), typeof ResizeObserver < "u" && (this.ro = new ResizeObserver(([n]) => {
      let { width: a, height: o } = n.contentRect, r = Math.abs(a - this.size.w) > 1 || Math.abs(o - this.size.h) > 1;
      if (this.size = { w: a, h: o }, !(!r || !this.activeRuns)) for (let i of Array.from(ne)) i.ctrl === this && i.dir > 0 && Ne(i);
    }), this.ro.observe(t));
  }
  contentSize() {
    let t = this.root, s = getComputedStyle(t);
    return { w: t.clientWidth - (parseFloat(s.paddingLeft) || 0) - (parseFloat(s.paddingRight) || 0), h: t.clientHeight - (parseFloat(s.paddingTop) || 0) - (parseFloat(s.paddingBottom) || 0) };
  }
  update(t) {
    Object.assign(this.opts, t);
  }
  active(t) {
    let s = this.activeRuns > 0;
    this.activeRuns = Math.max(0, this.activeRuns + t);
    let n = this.activeRuns > 0;
    s !== n && this.root.dispatchEvent(new CustomEvent("asciireveal", { bubbles: true, detail: { active: n } }));
  }
  markHidden(t, s) {
    let n = this.hidden.get(t);
    n || this.hidden.set(t, n = /* @__PURE__ */ new Set()), n.has(s) ? me(t, s) : n.add(s);
  }
  clearHidden(t) {
    for (let [s, n] of Array.from(this.hidden)) if (!(!t.contains(s) && s !== t)) {
      for (let a of n) me(s, a);
      this.hidden.delete(s);
    }
  }
  origin(t, s) {
    let n = s.getBoundingClientRect(), a = { x: n.left + n.width / 2, y: n.top + n.height / 2 };
    return !t || t === "center" ? a : t === "top-left" ? { x: n.left, y: n.top } : t === "pointer" ? Xe || a : t;
  }
  env(t, s) {
    let n = this.overlay.getBoundingClientRect(), a = getComputedStyle(this.root), o = (f) => a.getPropertyValue(f).trim(), r = pe(o("--ascii-flash")), i = 120, l = Math.max(0, -n.left - i), c = Math.max(0, -n.top - i), h = Math.min(n.width, window.innerWidth - n.left + i), g = Math.min(n.height, window.innerHeight - n.top + i);
    return { preset: fe(t.preset ?? this.opts.preset), timing: Lt[t.duration ?? this.opts.duration ?? "fast"], scale: 1 / Math.max(0.1, t.speed ?? this.opts.speed ?? 1), ox: n.left, oy: n.top, ow: n.width, oh: n.height, region: { x: l, y: c, w: Math.max(0, h - l), h: Math.max(0, g - c) }, overlay: this.overlay, root: this.root, font: o("--ascii-font") || Ge, accent: o("--ascii-accent") || null, flash: r, glyph: o("--ascii-glyph") || null, dpr: qe(), origin: this.origin(t.origin ?? this.opts.origin, s), styles: /* @__PURE__ */ new Map(), clips: /* @__PURE__ */ new Map() };
  }
  collect(t, s, n) {
    let a = this.opts.selector, o = (m) => !m.closest(".ar-overlay") && (!a || !!m.closest(a)), r = (m) => {
      let p = Array.from(t.querySelectorAll(m));
      return t.matches(m) && p.unshift(t), p.filter((b) => o(b) && !b.closest('[data-ascii="skip"],[data-ascii-skeleton]'));
    }, i = r(this.opts.surfaces || '[data-ascii="surface"]'), l = r(this.opts.fades || '[data-ascii="fade"]'), c = r(this.opts.media || 'img, canvas, video, [data-ascii="media"]'), h = [], g = this.seed + ++this.n * 131;
    for (let m of i) {
      let p = _t(m, s, n);
      p && h.push(p);
    }
    for (let m of l) {
      let p = Wt(m, s);
      p && h.push(p);
    }
    for (let m of c) {
      let p = Bt(m, s, n);
      p && h.push(p);
    }
    let f = document.createTreeWalker(t, NodeFilter.SHOW_TEXT, { acceptNode: (m) => {
      let p = m.parentElement;
      return !p || !m.nodeValue || !m.nodeValue.trim() || ut.has(p.tagName) || p.closest(".ar-overlay") || p.closest('[data-ascii="skip"],[data-ascii-skeleton]') || a && !p.closest(a) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    } }), u = 0;
    for (; f.nextNode(); ) {
      let m = Dt(f.currentNode, s, g + u++ * 977, n);
      m && h.push(m);
    }
    if (i.length) for (let m of h) {
      if (m.holdName === Ee) continue;
      let p = m.holdEl;
      m.insideSurface = i.some((b) => b !== p && b.contains(p));
    }
    return h;
  }
  collectLite(t) {
    var _a;
    let s = this.opts.selector, n = (i) => !i.closest('.ar-overlay,[data-ascii="skip"],[data-ascii-skeleton]') && (!s || !!i.closest(s)), a = [], o = (i, l) => {
      let c = Array.from(t.querySelectorAll(i));
      t.matches(i) && c.unshift(t);
      for (let h of c) n(h) && a.push({ key: h, holdEl: h, holdName: l });
    };
    o(this.opts.surfaces || '[data-ascii="surface"]', Ee), o(this.opts.fades || '[data-ascii="fade"]', ke), o(this.opts.media || 'img, canvas, video, [data-ascii="media"]', Oe);
    let r = document.createTreeWalker(t, NodeFilter.SHOW_TEXT);
    for (; r.nextNode(); ) {
      let i = r.currentNode, l = i.parentElement;
      !l || !((_a = i.nodeValue) == null ? void 0 : _a.trim()) || ut.has(l.tagName) || !n(l) || a.push({ key: i, holdEl: l, holdName: de });
    }
    return a;
  }
  makeLayer(t, s = t.region) {
    let n = t.dpr, a = () => {
      let i = document.createElement("canvas");
      return i.width = Math.max(1, Math.round(s.w * n)), i.height = Math.max(1, Math.round(s.h * n)), Object.assign(i.style, { left: s.x + "px", top: s.y + "px", width: s.w + "px", height: s.h + "px" }), this.overlay.appendChild(i), i;
    }, o = a(), r = a();
    return { live: r, lctx: r.getContext("2d"), bake: o, bctx: o.getContext("2d"), x: s.x, y: s.y, w: s.w, h: s.h, dpr: n };
  }
  async run(t, s = {}) {
    var _a, _b, _c;
    if (!Z()) return;
    let n = s.within || this.root;
    if (t < 0 && (s.instant || le() || ct())) {
      this.lastRects = [];
      for (let u of this.collectLite(n)) {
        let m = te.get(u.key);
        m ? ((_a = m.byKey.get(u.key)) == null ? void 0 : _a.dispose(), m.baked.delete(m.byKey.get(u.key)), te.delete(u.key)) : dt(u.holdEl, u.holdName), u.holdName !== de && u.holdEl.style.setProperty("--ar-o", "0"), this.markHidden(u.holdEl, u.holdName);
      }
      return;
    }
    let a = this.env(s, n);
    this.size = this.contentSize();
    let o = null, r = a.region, i = () => o || (o = this.makeLayer(a, r)), l = this.collect(n, a, i);
    {
      let u = 1 / 0, m = 1 / 0, p = -1 / 0, b = -1 / 0;
      for (let k of l) {
        let v = k.rect;
        !v || k.holdName === ke || (u = Math.min(u, v.x), m = Math.min(m, v.y), p = Math.max(p, v.x + v.w), b = Math.max(b, v.y + v.h));
      }
      let w = a.region;
      isFinite(u) && (u = Math.max(w.x, Math.floor(u - 4)), m = Math.max(w.y, Math.floor(m - 4)), p = Math.min(w.x + w.w, Math.ceil(p + 4)), b = Math.min(w.y + w.h, Math.ceil(b + 4)), r = { x: u, y: m, w: Math.max(1, p - u), h: Math.max(1, b - m) });
    }
    if (t < 0 && (this.lastRects = l.filter((u) => u.rect).map((u) => u.rect)), t > 0 && (le() || ct())) {
      for (let u of l) {
        let m = te.get(u.key);
        m && ((_b = m.byKey.get(u.key)) == null ? void 0 : _b.dispose(), me(u.holdEl, u.holdName), te.delete(u.key));
      }
      this.clearHidden(n), n.animate && n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
      return;
    }
    let c, h = { ctrl: this, dir: t, start: 1 / 0, targets: l, byKey: new Map(l.map((u) => [u.key, u])), baked: /* @__PURE__ */ new Set(), layer: null, lastPaint: -1 / 0, done: new Promise((u) => c = u), resolve: () => c(), live: false };
    for (let u of l) It(h, u), u.init(t);
    h.layer = o, t > 0 && this.clearHidden(n);
    let g = a.timing, f = g.vel / a.scale;
    for (let u of l) {
      let m = Math.min(Math.hypot(u.cx - a.origin.x, u.cy - a.origin.y) / f, g.maxWave * a.scale);
      u.offset = m + (u.insideSurface && t > 0 ? g.onSurface * a.scale : 0);
    }
    for (let u of l) t > 0 && u.ready ? (u.pending = true, u.ready().then(() => {
      var _a2;
      (_a2 = u.prepare) == null ? void 0 : _a2.call(u), u.pending = false, h.live && (u.offset = Math.max(u.offset, performance.now() - h.start));
    })) : (_c = u.prepare) == null ? void 0 : _c.call(u);
    return this.destroyed || !l.some((u) => te.get(u.key) === h) ? (U(o == null ? void 0 : o.live), U(o == null ? void 0 : o.bake), h.resolve(), h.done) : (h.start = performance.now() + 16, h.live = true, ne.add(h), this.active(1), je(), h.done);
  }
  reveal(t = {}) {
    return this.opts.lazy !== false && !t.within && Z() && !le() && "IntersectionObserver" in window ? this.lazyReveal(t) : this.run(1, t);
  }
  lazyReveal(t) {
    var _a;
    let s = (c) => Array.from(c.children).filter((h) => !h.classList.contains("ar-overlay")), n = this.root;
    for (; s(n).length === 1; ) n = s(n)[0];
    let a = s(n), o = window.innerHeight, r = [], i = [];
    for (let c of a) {
      let h = c.getBoundingClientRect();
      (h.top < o * 1.02 && h.bottom > 0 ? r : i).push(c);
    }
    if (!i.length || !r.length) return this.run(1, t);
    (_a = this.io) == null ? void 0 : _a.disconnect();
    let l = new IntersectionObserver((c) => {
      for (let h of c) {
        if (!h.isIntersecting) continue;
        l.unobserve(h.target);
        let g = h.target.getBoundingClientRect();
        this.run(1, { ...t, within: h.target, origin: { x: g.left + g.width / 2, y: Math.max(g.top, 0) } });
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    this.io = l;
    for (let c of i) this.run(-1, { ...t, within: c, instant: true }), l.observe(c);
    return Promise.all(r.map((c) => this.run(1, { ...t, within: c }))).then(() => {
    });
  }
  hide(t) {
    return this.run(-1, t);
  }
  shimmer(t) {
    if (!Z()) return;
    if (!t) {
      this.shimmerLoop && this.shimmerLoop.stopAt === 1 / 0 && (this.shimmerLoop.stopAt = performance.now());
      return;
    }
    if (this.shimmerLoop) {
      this.shimmerLoop.stopAt = 1 / 0;
      return;
    }
    if (le()) return;
    let s = this.mascotDraw();
    if (!s && this.root.querySelector("[data-ascii-skeleton]")) return;
    let n = qe(), a = this.overlay.getBoundingClientRect(), o = document.createElement("canvas");
    o.width = Math.round(a.width * n), o.height = Math.round(a.height * n), Object.assign(o.style, { left: "0px", top: "0px", width: a.width + "px", height: a.height + "px" }), this.overlay.appendChild(o);
    let r = o.getContext("2d");
    if (s) {
      let k = this.mascotLoop(o, r, s, n, a);
      this.shimmerLoop = k, se.add(k), je();
      return;
    }
    let i = fe(this.opts.preset), l = i.ramp.slice(1, Math.max(3, Math.ceil(i.ramp.length * 0.6))), c = ge(this.root, "--ascii-font") || Ge, h = ge(this.root, "--ascii-accent"), g = (i.accentGlyphs || i.cursor) && h ? h : ge(this.root, "--ascii-glyph") || getComputedStyle(this.root).color, f = (this.lastRects.length ? this.lastRects : [{ x: 0, y: 0, w: a.width, h: a.height }]).map((k) => ({ x: k.x * n, y: k.y * n, w: k.w * n, h: k.h * n })), u = 11 * n, m = u * 0.62, p = performance.now(), b = -1 / 0, w = { stopAt: 1 / 0, canvas: o, render: (k) => {
      let v = k - p, S = Q(v / 260), C = w.stopAt === 1 / 0 ? 1 : 1 - Q((k - w.stopAt) / 260);
      if (C <= 0) return U(o), this.shimmerLoop === w && (this.shimmerLoop = null), false;
      if (v - b < 33 && S >= 1 && C >= 1) return true;
      b = v, r.clearRect(0, 0, o.width, o.height), r.globalAlpha = 0.6 * S * C, r.font = `${Math.round(u)}px ${c}`, r.textAlign = "center", r.textBaseline = "middle", r.fillStyle = g;
      let N = Math.floor(v / 70);
      for (let E of f) {
        let B = Math.max(1, Math.floor(E.w / m)), F = Math.max(1, Math.floor(E.h / u)), Y = E.x + (E.w - B * m) / 2;
        for (let L = 0; L < F; L++) for (let x = 0; x < B; x++) {
          let A = 0.5 + 0.5 * Math.sin(x * 0.5 - v * 7e-3 + L * 1.7 + E.y * 0.01), d = Math.floor(A * l.length * 0.999);
          K(x + E.x | 0, L, N) < 0.2 && (d = Math.floor(K(x, L + E.y | 0, N) * l.length)), r.fillText(l[d], Y + (x + 0.5) * m, E.y + (L + 0.5) * u + (E.h - F * u) / 2);
        }
      }
      return r.globalAlpha = 1, true;
    } };
    this.shimmerLoop = w, se.add(w), je();
  }
  mascotDraw() {
    var _a;
    let t = this.opts.mascot;
    return t ? typeof t == "function" ? t : t in we ? we[t] : (((_a = this.mascotCache) == null ? void 0 : _a.key) !== t && (this.mascotCache = { key: t, draw: Ae(t) }), this.mascotCache.draw) : null;
  }
  mascotLoop(t, s, n, a, o) {
    let r = 1 / 0, i = 1 / 0, l = -1 / 0, c = -1 / 0;
    for (let d of this.lastRects) r = Math.min(r, d.x), i = Math.min(i, d.y), l = Math.max(l, d.x + d.w), c = Math.max(c, d.y + d.h);
    isFinite(r) || (r = 0, i = 0, l = o.width, c = o.height), r -= 12, i -= 12, l += 12, c += 12;
    let h = Math.min(170, o.height);
    if (c - i < h) {
      let d = (i + c) / 2;
      i = d - h / 2, c = d + h / 2;
    }
    r = Math.max(0, r), i = Math.max(0, i), l = Math.min(o.width, l), c = Math.min(o.height, c);
    let f = fe(this.opts.preset).ramp, u = f.length, m = ge(this.root, "--ascii-font") || Ge, p = ge(this.root, "--ascii-mascot") || getComputedStyle(this.root).color, b = 7 * a, w = b * 0.62, k = Math.max(4, Math.floor((l - r) * a / w)), v = Math.max(4, Math.floor((c - i) * a / b)), S = r * a + ((l - r) * a - k * w) / 2, C = i * a + ((c - i) * a - v * b) / 2, N = document.createElement("canvas"), E = k * 2, B = Math.round(v * 2 * (b / w));
    N.width = E, N.height = B;
    let F = N.getContext("2d", { willReadFrequently: true }), Y = B / v, L = performance.now(), x = -1 / 0, A = { stopAt: 1 / 0, canvas: t, render: (d) => {
      let M = d - L, H = Q(M / 320), P = A.stopAt === 1 / 0 ? 0 : Q((d - A.stopAt) / 450);
      if (P >= 1) return U(t), U(N), this.shimmerLoop === A && (this.shimmerLoop = null), false;
      if (M - x < 33) return true;
      x = M, F.clearRect(0, 0, E, B), F.save(), n(F, E, B, M / 1e3, p), F.restore();
      let O = F.getImageData(0, 0, E, B).data;
      s.clearRect(0, 0, t.width, t.height), s.font = `${Math.round(b)}px ${m}`, s.textAlign = "center", s.textBaseline = "middle";
      let $ = Math.floor(M / 80), _ = "";
      for (let R = 0; R < v; R++) {
        let J = Math.min(B - 1, Math.floor((R + 0.5) * Y));
        for (let j = 0; j < k; j++) {
          if (K(j, R, 9) > H || K(j, R, 13) < P) continue;
          let oe = j * 2 + 1, I = 0, y = 0, D = 0, z = 0;
          for (let T = 0; T < 4; T++) {
            let G = (Math.max(0, J - (T >> 1)) * E + Math.max(0, oe - (T & 1))) * 4, X = O[G + 3] / 255;
            I += X, y += O[G] * X, D += O[G + 1] * X, z += O[G + 2] * X;
          }
          if (I < 0.25) continue;
          y /= I, D /= I, z /= I, I /= 4;
          let V = I;
          K(j, R, $) < 0.12 && (V += (K(j, R, $ + 5) - 0.5) * 0.4);
          let q = Math.max(1, Math.min(u - 1, Math.round(Q(V) * (u - 1)))), W = `rgb(${y & 248},${D & 248},${z & 248})`;
          W !== _ && (s.fillStyle = W, _ = W), s.fillText(f[q], S + (j + 0.5) * w, C + (R + 0.5) * b);
        }
      }
      return true;
    } };
    return A;
  }
  destroy() {
    var _a, _b, _c, _d;
    this.destroyed = true, (_a = this.io) == null ? void 0 : _a.disconnect(), this.io = null, (_b = this.ro) == null ? void 0 : _b.disconnect(), this.ro = null;
    for (let t of Array.from(ne)) if (t.ctrl === this) {
      ne.delete(t);
      for (let s of t.targets) te.get(s.key) === t && (te.delete(s.key), s.dispose(), me(s.holdEl, s.holdName));
      U((_c = t.layer) == null ? void 0 : _c.live), U((_d = t.layer) == null ? void 0 : _d.bake), t.resolve();
    }
    this.activeRuns = 0;
    for (let [t, s] of this.hidden) for (let n of s) me(t, n);
    this.hidden.clear(), this.shimmerLoop && (se.delete(this.shimmerLoop), U(this.shimmerLoop.canvas), this.shimmerLoop = null), this.ownOverlay ? this.overlay.remove() : this.overlay.replaceChildren();
  }
};
function Re(e, t = {}) {
  return new Ue(e, t);
}
var Gt = typeof window < "u" ? import_react.useLayoutEffect : import_react.useEffect;
var jt = () => () => {
};
var bt = Mt.useSyncExternalStore;
function Xt() {
  return bt ? bt(jt, () => false, () => true) : false;
}
var Yt = (0, import_react.forwardRef)(function({ as: t = "div", preset: s = "decode", speed: n = 1, duration: a = "fast", origin: o = "center", selector: r, revealOnMount: i = true, revealOnHydrate: l = false, loading: c, shimmer: h = true, mascot: g = null, lazy: f = true, fallback: u = true, onRevealComplete: m, style: p, children: b, ...w }, k) {
  let v = (0, import_react.useRef)(null), S = (0, import_react.useRef)(null), C = (0, import_react.useRef)(null), N = (0, import_react.useRef)(c), E = (0, import_react.useRef)(m);
  E.current = m;
  let B = Xt(), F = (0, import_react.useRef)(B), [Y, L] = (0, import_react.useState)(() => !F.current && (i || !!c));
  Gt(() => {
    let A = v.current, d = S.current;
    if (!A || !d) return;
    let M = Re(A, { overlay: d, preset: s, speed: n, duration: a, origin: o, selector: r, mascot: g, lazy: f, fallback: u });
    return C.current = M, A.removeAttribute("data-ar-pending"), N.current ? (M.hide({ instant: true }), h && M.shimmer(true)) : i && (!F.current || l) && M.reveal().then(() => {
      var _a;
      return (_a = E.current) == null ? void 0 : _a.call(E);
    }), L(false), () => {
      M.destroy(), C.current = null;
    };
  }, []), (0, import_react.useEffect)(() => {
    var _a;
    (_a = C.current) == null ? void 0 : _a.update({ preset: s, speed: n, duration: a, origin: o, selector: r, mascot: g, lazy: f, fallback: u });
  }, [s, n, a, o, r, g, f, u]), (0, import_react.useEffect)(() => {
    let A = C.current, d = N.current;
    N.current = c, !(!A || d === c || c === void 0) && (c ? A.hide().then(() => {
      N.current && h && A.shimmer(true);
    }) : (A.shimmer(false), A.reveal({ within: v.current ?? void 0 }).then(() => {
      var _a;
      return (_a = E.current) == null ? void 0 : _a.call(E);
    })));
  }, [c, h]), (0, import_react.useImperativeHandle)(k, () => ({ reveal: (A) => {
    var _a;
    return ((_a = C.current) == null ? void 0 : _a.reveal(A)) ?? Promise.resolve();
  }, hide: (A) => {
    var _a;
    return ((_a = C.current) == null ? void 0 : _a.hide(A)) ?? Promise.resolve();
  }, get element() {
    return v.current;
  } }), []);
  let x = { position: "relative", ...p };
  return (0, import_react.createElement)(t, { ...w, ref: v, style: x, "data-ar-pending": Y ? "" : void 0, "aria-busy": c ? true : w["aria-busy"] }, b, (0, import_react.createElement)("div", { ref: S, className: "ar-overlay", "aria-hidden": true }));
});
function Ut(e = {}) {
  let t = (0, import_react.useRef)(null), s = (0, import_react.useRef)(e);
  s.current = e;
  let n = (0, import_react.useCallback)((r) => {
    var _a;
    if ((_a = t.current) == null ? void 0 : _a.destroy(), t.current = null, !r) return;
    let { revealOnMount: i = true, ...l } = s.current, c = Re(r, l);
    t.current = c, i && c.reveal();
  }, []);
  (0, import_react.useEffect)(() => {
    var _a;
    let { revealOnMount: r, ...i } = e;
    (_a = t.current) == null ? void 0 : _a.update(i);
  });
  let a = (0, import_react.useCallback)((r) => {
    var _a;
    return ((_a = t.current) == null ? void 0 : _a.reveal(r)) ?? Promise.resolve();
  }, []), o = (0, import_react.useCallback)((r) => {
    var _a;
    return ((_a = t.current) == null ? void 0 : _a.hide(r)) ?? Promise.resolve();
  }, []);
  return { ref: n, reveal: a, hide: o };
}
var ae = { dither: { base: "░░░░▒", wave: "▒▓▓█▓▒", gap: 0, bias: 0.9 }, scan: { base: "··:·:-", wave: "+=*#%@&$", gap: 0.08, bias: 1.6 }, braille: { base: "⠢⠔⠑⠊⠡⠌⠒⠤⠕⠪", wave: "⣿⣷⣯⣟⡿⢿⣻⣽⣾⣶", gap: 0.02, bias: 1 }, terminal: { base: "01", wave: "01", gap: 0.12, bias: 1 } };
var wn = ae.scan.base;
var Fe = `
:where(.ars){position:relative;display:block;font-family:var(--ascii-font,ui-monospace,"SF Mono",Menlo,Consolas,monospace);color:var(--ascii-skeleton,currentColor);user-select:none;pointer-events:none;--ars-base:.3;--ars-wave:.9;--ars-band:45%;--ars-speed:1.8s}
.ars-line,.ars-block{position:relative;display:block;overflow:hidden;white-space:pre;line-height:1.3;contain:inline-size layout paint style}
.ars-line+.ars-line{margin-top:.55em}
.ars-block{line-height:1;border-radius:var(--ars-radius,8px);background:color-mix(in srgb,currentColor 6%,transparent)}
.ars-base{display:block;opacity:var(--ars-base)}
.ars>canvas{position:absolute;left:0;top:0;pointer-events:none}
.ars-dither{--ars-base:.22;--ars-wave:.75;--ars-band:55%}
.ars-dither .ars-line{line-height:1;letter-spacing:-.02em}
.ars-braille{--ars-base:.35;--ars-wave:1;--ars-band:40%}
.ars-scan{--ars-base:.28;--ars-wave:.95;--ars-band:38%}
.ars-terminal{--ars-base:.16;--ars-wave:1;--ars-band:35%;--ars-speed:1.5s;--ars-wave-color:var(--ascii-accent,currentColor)}`;
var Se = 120;
var Ce = 96;
function $e(e, t, s = ae.scan.base, n = 0.08, a = 1.6) {
  let o = "";
  for (let r = 0; r < t; r++) o += K(r, e, 17) < n ? " " : s[Math.floor(Math.pow(K(r, e, 29), a) * s.length)];
  return o;
}
function Ze(e, t, s, n) {
  let a = ae[e] || ae.dither;
  return Array.from({ length: s }, (o, r) => $e(t + r, n, a.base, a.gap, a.bias)).join(`
`);
}
var et = ["100%", "94%", "72%", "88%", "60%"];
var Jt = (e) => typeof e == "number" ? `${e}px` : e;
function vt(e = {}) {
  let { variant: t = "dither", lines: s = 3, widths: n = et, rows: a, seed: o = 1, css: r = true, animate: i = true } = e, l = (g) => g.replace(/&/g, "&amp;").replace(/</g, "&lt;"), c = (g, f, u, m) => {
    let p = Ze(t, o * 97 + g * 13, m, a ? Ce : Se);
    return `<span class="${f}" style="${u}"><span class="ars-base">${l(p)}</span></span>`;
  }, h = a ? c(0, "ars-block", "", a) : Array.from({ length: s }, (g, f) => c(f, "ars-line", `width:${Jt(n[f % n.length])};`, 1)).join("");
  return `${r ? `<style>${Fe}</style>` : ""}<span class="ars ars-${t}" data-ascii-skeleton${i ? ` data-ars-animate="${o}"` : ""} aria-hidden="true">${h}</span>`;
}
var Qt = 33;
var Zt = 120;
var en = 90;
var De = 16;
var ye = /* @__PURE__ */ new Set();
var Be = /* @__PURE__ */ new WeakMap();
var tt = 0;
var wt = 0;
var nt = 0;
var ot = 0;
var _e = null;
var tn = (() => {
  let e = new Float32Array(257);
  for (let t = 0; t <= 256; t++) {
    let s = t / 256, n = 0, a = 1, o = s;
    for (let r = 0; r < 28; r++) o = (n + a) / 2, 3 * (1 - o) ** 2 * o * 0.45 + 3 * (1 - o) * o * o * 0.55 + o ** 3 < s ? n = o : a = o;
    e[t] = 3 * (1 - o) ** 2 * o * 0.05 + 3 * (1 - o) * o * o * 0.95 + o ** 3;
  }
  return (t) => e[Math.round(t * 256)];
})();
var nn = (e) => Object.keys(ae).find((t) => e.classList.contains("ars-" + t)) || "dither";
function on(e) {
  e.dirty = false;
  let t = e.root, s = t.getBoundingClientRect();
  e.mw = s.width, e.mh = s.height;
  let n = Math.min(2, window.devicePixelRatio || 1), a = getComputedStyle(t);
  e.band = (parseFloat(a.getPropertyValue("--ars-band")) || 45) / 100, e.opacity = parseFloat(a.getPropertyValue("--ars-wave")) || 0.9, e.speed = (parseFloat(a.getPropertyValue("--ars-speed")) || 1.8) * 1e3;
  let o = nn(t), r = Number(t.getAttribute("data-ars-animate")) || 1, i = a.getPropertyValue("--ars-wave-color").trim();
  for (let l of e.rows) U(l.img);
  return e.rows = Array.from(t.querySelectorAll(".ars-line,.ars-block")).map((l, c) => {
    let h = l.getBoundingClientRect(), g = l.querySelector(".ars-base") || l, f = getComputedStyle(g), u = getComputedStyle(l), m = l.classList.contains("ars-block"), p = (g.textContent || "").split(`
`).length, b = parseFloat(u.lineHeight) || h.height / p, w = !i || /currentcolor/i.test(i) ? f.color : i, k = Math.max(1, Math.ceil(h.width * n)), v = Math.max(1, Math.ceil(h.height * n)), S = document.createElement("canvas");
    S.width = k, S.height = v * 2;
    let C = S.getContext("2d");
    C.font = `${f.fontStyle} ${f.fontWeight} ${f.fontSize} ${f.fontFamily}`, C.fillStyle = w, C.textBaseline = "middle";
    let N = parseFloat(f.letterSpacing) || 0, E = C.measureText("M").width + N, B = Math.min(m ? Ce : Se, Math.ceil(h.width / Math.max(1, E)) + 1), F = !N || typeof C.letterSpacing == "string";
    N && F && (C.letterSpacing = N + "px");
    let Y = ae[o], L = r * 97 + c * 13;
    for (let d = 0; d < 2; d++) {
      C.setTransform(n, 0, 0, n, 0, d * v);
      for (let M = 0; M < p; M++) {
        let H = $e(L + M + 300 * (d + 1), B, Y.wave, Y.gap, Y.bias), P = M * b + b / 2;
        if (F) C.fillText(H, 0, P);
        else for (let O = 0; O < B; O++) H[O] !== " " && C.fillText(H[O], O * E, P);
      }
    }
    let x = u.borderTopLeftRadius, A = x.endsWith("%") ? parseFloat(x) / 100 * Math.min(h.width, h.height) : parseFloat(x) || 0;
    return { i: c, x: h.left - s.left, y: h.top - s.top, w: h.width, h: h.height, radius: Math.min(A, Math.min(h.width, h.height) / 2), img: S, fh: v };
  }), () => {
    e.canvas.width = Math.max(1, Math.ceil(s.width * n)), e.canvas.height = Math.max(1, Math.ceil(s.height * n)), e.canvas.style.width = s.width + "px", e.canvas.style.height = s.height + "px";
  };
}
function rn(e, t) {
  let { ctx: s, canvas: n } = e, a = n.width / Math.max(1, parseFloat(n.style.width) || 1);
  s.setTransform(1, 0, 0, 1, 0, 0), s.clearRect(0, 0, n.width, n.height), s.setTransform(a, 0, 0, a, 0, 0);
  let o = Math.floor(t / Zt) % 2;
  for (let r of e.rows) {
    let i = ((t - r.i * en) % e.speed + e.speed) % e.speed / e.speed, l = r.w * e.band, c = (r.w - l) * (-1.2 + 3.4 * tn(i)), h = Math.max(0, c), g = Math.min(r.w, c + l);
    if (!(g <= h)) {
      s.save(), s.beginPath(), r.radius > 0 && s.roundRect ? s.roundRect(r.x, r.y, r.w, r.h, r.radius) : s.rect(r.x, r.y, r.w, r.h), s.clip();
      for (let f = 0; f < De; f++) {
        let u = c + l * f / De, m = c + l * (f + 1) / De, p = Math.max(h, u), b = Math.min(g, m);
        if (b <= p) continue;
        let w = (f + 0.5) / De;
        s.globalAlpha = (w < 0.45 ? w / 0.45 : w > 0.55 ? (1 - w) / 0.45 : 1) * e.opacity, s.drawImage(r.img, p * a, o * r.fh, (b - p) * a, r.h * a, r.x + p, r.y, b - p, r.h);
      }
      s.restore();
    }
  }
}
function Tt(e) {
  if (tt = ye.size ? requestAnimationFrame(Tt) : 0, ot++, document.hidden || e - wt < Qt) return;
  wt = e;
  let t = e - nt, s = 6, n = [];
  for (let a of ye) {
    if (!a.dirty || !a.visible || !a.root.isConnected || s <= 0 || ot - a.born < 2) continue;
    let o = performance.now();
    n.push(on(a)), s -= performance.now() - o;
  }
  n.forEach((a) => a());
  for (let a of ye) !a.dirty && a.visible && a.root.isConnected && rn(a, t);
}
function Le(e) {
  if (!Z() || le()) return () => {
  };
  let t = Be.get(e);
  if (t) return () => xt(t);
  let s = document.createElement("canvas");
  s.setAttribute("aria-hidden", "true"), e.appendChild(s);
  let n = { root: e, canvas: s, ctx: s.getContext("2d"), rows: [], dirty: true, visible: true, band: 0.45, opacity: 0.9, speed: 1800, ro: null, mw: -1, mh: -1, born: ot };
  return typeof ResizeObserver < "u" && (n.ro = new ResizeObserver(() => {
    let a = e.getBoundingClientRect();
    (a.width !== n.mw || a.height !== n.mh) && (n.dirty = true);
  }), n.ro.observe(e)), !_e && typeof IntersectionObserver < "u" && (_e = new IntersectionObserver((a) => {
    for (let o of a) {
      let r = Be.get(o.target);
      r && (r.visible = o.isIntersecting, r.visible || r.ctx.clearRect(0, 0, r.canvas.width, r.canvas.height));
    }
  })), _e == null ? void 0 : _e.observe(e), ye.add(n), Be.set(e, n), document.fonts && document.fonts.status !== "loaded" && document.fonts.ready.then(() => {
    n.dirty = true;
  }), nt || (nt = performance.now()), tt || (tt = requestAnimationFrame(Tt)), () => xt(n);
}
function xt(e) {
  var _a;
  if (ye.has(e)) {
    ye.delete(e), Be.delete(e.root), (_a = e.ro) == null ? void 0 : _a.disconnect(), _e == null ? void 0 : _e.unobserve(e.root), U(e.canvas);
    for (let t of e.rows) U(t.img);
    e.rows = [];
  }
}
function Et(e = document) {
  if (!Z()) return () => {
  };
  let t = Array.from(e.querySelectorAll("[data-ars-animate]")).map(Le);
  return () => t.forEach((s) => s());
}
var rt = (e) => typeof e == "number" ? `${e}px` : e;
function cn({ variant: e = "dither", lines: t = 3, widths: s = et, rows: n, width: a, height: o, circle: r, seed: i = 1, animate: l = true, as: c = "span", style: h, className: g, ...f }) {
  let u = (0, import_react2.useRef)(null), m = s.join("|");
  (0, import_react2.useEffect)(() => l && u.current ? Le(u.current) : void 0, [l, e, t, n, i, a, o, r, m]);
  let p = (0, import_react2.useMemo)(() => {
    let w = (k, v, S, C) => (0, import_react2.createElement)("span", { key: k, className: S, style: C }, (0, import_react2.createElement)("span", { className: "ars-base" }, Ze(e, i * 97 + k * 13, v, n ? Ce : Se)));
    return n ? [w(0, n, "ars-block", { width: rt(a), height: rt(o), ...r ? { "--ars-radius": "50%" } : null })] : Array.from({ length: t }, (k, v) => w(v, 1, "ars-line", { width: rt(s[v % s.length]) }));
  }, [e, t, m, n, a, o, r, i]), b = `ars ars-${e}`;
  return (0, import_react2.createElement)(c, { ...f, ref: u, className: g ? `${b} ${g}` : b, style: h, "data-ascii-skeleton": "", "data-ars-animate": l ? String(i) : void 0, "aria-hidden": true }, (0, import_react2.createElement)("style", { href: "ascii-reveal-skeleton", precedence: "default", dangerouslySetInnerHTML: { __html: Fe } }), ...p);
}
export {
  Yt as AsciiReveal,
  cn as AsciiSkeleton,
  Le as animateSkeleton,
  Et as animateSkeletons,
  vt as asciiSkeletonHTML,
  Re as createAsciiReveal,
  Ae as imageMascot,
  we as mascots,
  ve as presets,
  fe as resolvePreset,
  Ut as useAsciiReveal
};
//# sourceMappingURL=ascii-reveal.js.map

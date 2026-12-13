import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DEMO_URL, LINKEDIN_URL, PAGES } from "../routes.ts";
import { setTheme, toggleTheme } from "../../../utils/theme.ts";
import { pond, pondStats, PALETTES, PaletteName } from "../../../components/Pond.tsx";

type Line = { kind: "in" | "out" | "ok" | "err"; text: string };

const CHIPS = ["open --work", "feed", "koi +1", "palette", "help"];
const FORTUNES = [
  "It works on my machine.",
  "There are two hard things: cache invalidation, naming things, and off-by-one errors.",
  "Make it work, make it right, make it fast, in that order.",
  "The best code is the code you never had to write.",
  "A calm pond is just a very patient deploy.",
  "Ship small. Ship often. Feed the koi.",
  "Weeks of coding can save you hours of planning.",
];
const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)];
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));
const started = performance.now();
const reduce = () => globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Floating command bar: type, click a chip or hit Ctrl/⌘+K. Output streams in line by line. */
function CommandBar() {
  const navigate = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [log, setLog] = useState<Line[]>([]);
  const hist = useRef<string[]>([]);
  const histAt = useRef(0);
  const clearLog = () => {
    timers.current.forEach(clearTimeout); // pending lines must not reappear
    setLog([]);
  };

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        input.current?.focus();
      }
    };
    globalThis.addEventListener("keydown", onKey);
    return () => {
      globalThis.removeEventListener("keydown", onKey);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  /** Replaces the log with the command echo, then streams `lines` (instantly under reduced motion). */
  const stream = (cmd: string, lines: Line[]) => {
    timers.current.forEach(clearTimeout);
    const first: Line = { kind: "in", text: cmd };
    if (reduce()) return setLog([first, ...lines]);
    setLog([first]);
    timers.current = lines.map((l, i) => setTimeout(() => setLog((cur) => [...cur, l]), 110 * (i + 1)));
  };

  const run = (raw: string) => {
    const [cmd = "", ...rest] = raw.trim().split(/\s+/);
    if (raw.trim()) { hist.current.push(raw.trim()); histAt.current = hist.current.length; }
    const num = parseInt(rest[0] ?? "", 10);
    const arg = (rest[0] ?? "").toLowerCase().replace(/^(--|~?\/?)/, "");
    const out = (...t: string[]): Line[] => t.map((text) => ({ kind: "out", text }));
    switch (cmd.toLowerCase()) {
      case "":
        return;
      case "help":
        return stream(raw, out(
          "pages   open <page> · open --work · run --demo · ls · linkedin",
          "pond    koi [+n|-n|n] · feed [n] · pause · play · speed <0.2-3> · palette [koi|gold|ink] · grid [on|off] · scatter · reset",
          "tools   date · time · uptime · calc <expr> · echo <text> · neofetch · fortune · coin · dice [n] · accent <color|reset> · theme · history · whoami · clear",
          "keys    Esc closes · Ctrl/⌘+K focuses · ↑ ↓ history · click empty water to drop food",
        ));
      case "koi": {
        if (Number.isNaN(num)) return stream(raw, out(`${pondStats.koi} koi swimming`));
        pond(/^[+-]/.test(rest[0]) ? { type: "koi", delta: num } : { type: "koi", set: num });
        return stream(raw, [{ kind: "ok", text: `koi: ${pondStats.koi}` }]);
      }
      case "feed":
        pond({ type: "feed", n: clamp(Number.isNaN(num) ? 3 : num, 1, 20) });
        return stream(raw, [{ kind: "ok", text: `food: ${pondStats.food}` }]);
      case "pause":
      case "play":
        pond({ type: cmd.toLowerCase() as "pause" | "play" });
        return stream(raw, [{ kind: "ok", text: pondStats.paused ? "pond paused" : "pond flowing" }]);
      case "speed": {
        const v = parseFloat(rest[0] ?? "");
        if (Number.isNaN(v)) return stream(raw, out(`speed: ${pondStats.speed}x`));
        pond({ type: "speed", value: v });
        return stream(raw, [{ kind: "ok", text: `speed: ${pondStats.speed}x` }]);
      }
      case "palette": {
        const name = PALETTES.find((p) => p === arg);
        if (arg && !name) return stream(raw, [{ kind: "err", text: `palettes: ${PALETTES.join(" · ")}` }]);
        pond({ type: "palette", name: name as PaletteName | undefined });
        return stream(raw, [{ kind: "ok", text: `palette: ${pondStats.palette}` }]);
      }
      case "grid":
        pond({ type: "grid", on: arg === "on" ? true : arg === "off" ? false : undefined });
        return stream(raw, [{ kind: "ok", text: `grid: ${pondStats.grid ? "on" : "off"}` }]);
      case "scatter":
      case "reset":
        pond({ type: cmd.toLowerCase() as "scatter" | "reset" });
        return stream(raw, [{ kind: "ok", text: cmd.toLowerCase() === "reset" ? "new pond" : "koi startled" }]);
      case "date":
        return stream(raw, out(new Date().toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" })));
      case "time":
        return stream(raw, out(new Date().toLocaleTimeString()));
      case "uptime": {
        const s = Math.floor((performance.now() - started) / 1000);
        return stream(raw, out(`up ${Math.floor(s / 60)}m ${s % 60}s`));
      }
      case "calc": {
        const expr = rest.join(" ");
        if (!/^[\d\s+\-*/().%]+$/.test(expr)) return stream(raw, [{ kind: "err", text: "usage: calc 2*(3+4)" }]);
        try {
          const r = Function(`"use strict";return (${expr})`)();
          if (!Number.isFinite(r)) throw new Error();
          return stream(raw, out(`= ${r}`));
        } catch {
          return stream(raw, [{ kind: "err", text: "cannot calculate that" }]);
        }
      }
      case "echo":
        return stream(raw, out(rest.join(" ")));
      case "neofetch":
        return stream(raw, out(
          "jesus@portfolio",
          "role    Software Developer II",
          "stack   React · TypeScript · PHP · SQL · Azure",
          "base    Guadalajara, Jalisco",
          `theme   ${document.body.classList.contains("light") ? "light" : "dark"} · palette ${pondStats.palette}`,
          `pond    ${pondStats.koi} koi · ${pondStats.food} food`,
        ));
      case "fortune":
        return stream(raw, out(pick(FORTUNES)));
      case "coin":
        return stream(raw, out(pick(["heads", "tails"])));
      case "dice": {
        const sides = clamp(Number.isNaN(num) ? 6 : num, 2, 1000);
        return stream(raw, out(`d${sides}: ${1 + Math.floor(Math.random() * sides)}`));
      }
      case "accent": {
        if (!arg) return stream(raw, out("usage: accent <css color> | reset"));
        if (arg === "reset") document.body.style.removeProperty("--accent");
        else if (CSS.supports("color", arg) || CSS.supports("color", "#" + arg)) document.body.style.setProperty("--accent", CSS.supports("color", arg) ? arg : "#" + arg);
        else return stream(raw, [{ kind: "err", text: `not a colour: ${arg}` }]);
        return stream(raw, [{ kind: "ok", text: `accent: ${arg}` }]);
      }
      case "history":
        return stream(raw, out(...(hist.current.length > 1 ? hist.current.slice(0, -1).slice(-10) : ["(empty)"])));
      case "sudo":
        return stream(raw, [{ kind: "err", text: "jesus is not in the sudoers file. This incident will be reported to the koi." }]);
      case "ls":
        return stream(raw, out(PAGES.map((p) => p.cmd).join("   ")));
      case "whoami":
        return stream(raw, out("Jesus Valadez — Software Engineer", "Guadalajara, Jalisco · 6+ yrs · React · PHP · SQL"));
      case "theme": {
        if (arg === "light" || arg === "dark") setTheme(arg);
        else toggleTheme();
        return stream(raw, [{ kind: "ok", text: `theme: ${document.body.classList.contains("light") ? "light" : "dark"}` }]);
      }
      case "clear":
        return clearLog();
      case "linkedin":
        globalThis.open(LINKEDIN_URL, "_blank", "noopener");
        return stream(raw, [{ kind: "ok", text: "opening linkedin ↗" }]);
      case "run":
        if (arg !== "demo") return stream(raw, [{ kind: "err", text: "usage: run --demo" }]);
        globalThis.open(DEMO_URL, "_blank", "noopener");
        return stream(raw, [
          { kind: "out", text: "resolving jesusvala.github.io …" },
          { kind: "out", text: "loading resumegame" },
          { kind: "ok", text: "demo opened in a new tab ↗" },
        ]);
      case "cd":
      case "open":
      case "cat": {
        const page = arg === "" || arg === "~" || arg === "readme" ? PAGES[0] : PAGES.find((p) => p.cmd === arg || p.label === arg);
        if (!page) return stream(raw, [{ kind: "err", text: `no such page: ${rest[0] ?? ""}` }]);
        navigate(page.path);
        return stream(raw, [{ kind: "ok", text: `opened ~/jesus/${page.cmd}` }]);
      }
      default:
        return stream(raw, [{ kind: "err", text: `command not found: ${cmd}` }]);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    run(value);
    setValue("");
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const h = hist.current;
      histAt.current = clamp(histAt.current + (e.key === "ArrowUp" ? -1 : 1), 0, h.length);
      return setValue(h[histAt.current] ?? "");
    }
    if (e.key !== "Escape") return;
    if (log.length) clearLog();
    else e.currentTarget.blur();
  };

  return (
    <div className="cmdbar">
      {log.length > 0 && (
        <div className="cmdbar__log" role="log">
          {log.map((l, i) => (
            <div key={i} className="cmdbar__line" data-kind={l.kind}>
              {l.kind === "in" && <span aria-hidden="true">&gt; </span>}{l.text}
            </div>
          ))}
        </div>
      )}
      <form className="cmdbar__box" onSubmit={submit}>
        <label htmlFor="cmd-input" className="cmdbar__prompt">&gt;</label>
        <input
          id="cmd-input"
          name="command"
          ref={input}
          className="cmdbar__input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="try: koi +3, feed, palette gold, help…"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Command line"
        />
        {!focused && value === "" && <span className="cursor" aria-hidden="true" />}
        <span className="cmdbar__chips">
          {CHIPS.map((c) => (
            <button key={c} type="button" className="chipbtn" onClick={() => run(c)}>{c}</button>
          ))}
        </span>
        <kbd aria-hidden="true">⌘&nbsp;K</kbd>
      </form>
    </div>
  );
}

export default CommandBar;

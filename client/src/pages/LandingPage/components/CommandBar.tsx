import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DEMO_URL, LINKEDIN_URL, PAGES } from "../routes.ts";
import { setTheme, toggleTheme } from "../../../utils/theme.ts";

type Line = { kind: "in" | "out" | "ok" | "err"; text: string };

const CHIPS = ["open --work", "run --demo", "theme", "help"];
const reduce = () => globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Floating command bar: type, click a chip or hit Ctrl/⌘+K. Output streams in line by line. */
function CommandBar() {
  const navigate = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [log, setLog] = useState<Line[]>([]);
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
    const arg = (rest[0] ?? "").toLowerCase().replace(/^(--|~?\/?)/, "");
    const out = (...t: string[]): Line[] => t.map((text) => ({ kind: "out", text }));
    switch (cmd.toLowerCase()) {
      case "":
        return;
      case "help":
        return stream(raw, out("open <page>   open --work", "run --demo    play the game resume", "theme [light|dark]   ls  whoami  linkedin  clear", "Esc closes · Ctrl/⌘+K focuses"));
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
          placeholder="e.g. open --work, or press ⌘ K…"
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

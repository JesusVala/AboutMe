import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LINKEDIN_URL, PAGES } from "../routes.ts";

type Msg = { kind: "info" | "ok" | "err"; text: string };

const pad = (n: number) => String(n).padStart(2, "0");

/** Persistent status bar with a typed-command prompt (Ctrl+K to focus). */
function StatusBar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [msg, setMsg] = useState<Msg>({ kind: "info", text: "type help" });
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        input.current?.focus();
      }
    };
    globalThis.addEventListener("keydown", onKey);
    return () => {
      clearInterval(id);
      globalThis.removeEventListener("keydown", onKey);
    };
  }, []);

  const run = (raw: string): Msg => {
    const [cmd, ...rest] = raw.trim().split(/\s+/);
    const arg = (rest[0] ?? "").toLowerCase().replace(/^~?\/?/, "");
    switch (cmd?.toLowerCase()) {
      case "":
        return { kind: "info", text: "" };
      case "help":
        return { kind: "info", text: "help | ls | cd <page> | linkedin | clear" };
      case "ls":
        return { kind: "info", text: PAGES.map((p) => p.cmd).join("  ") };
      case "clear":
        return { kind: "info", text: "" };
      case "linkedin":
        globalThis.open(LINKEDIN_URL, "_blank", "noopener");
        return { kind: "ok", text: "opening linkedin" };
      case "cd":
      case "open":
      case "cat": {
        const page = arg === "" || arg === "~" || arg === "readme" ? PAGES[0] : PAGES.find((p) => p.cmd === arg || p.file === arg);
        if (!page) return { kind: "err", text: `no such file: ${rest[0] ?? ""}` };
        navigate(page.path);
        return { kind: "ok", text: `opened ${page.file}` };
      }
      default:
        return { kind: "err", text: `command not found: ${cmd}` };
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setMsg(run(value));
    setValue("");
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") e.currentTarget.blur();
  };

  const t = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

  return (
    <footer className="ide__status noselect">
      <span><b>●</b> main</span>
      <span>~/jesus{pathname === "/" ? "" : pathname}</span>
      <form className="cmd" onSubmit={submit}>
        <label htmlFor="cmd-input" className="cmd__prompt">$</label>
        <input
          id="cmd-input"
          ref={input}
          className="cmd__input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="command…  (Ctrl+K)"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Command line"
        />
        {!focused && value === "" && <span className="cursor" aria-hidden="true" />}
        <span className="cmd__msg" data-kind={msg.kind} role="status" aria-live="polite">{msg.text}</span>
      </form>
      <span className="ide__clock" aria-label="Local time">{t}</span>
    </footer>
  );
}

export default StatusBar;

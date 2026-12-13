import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { activeValueFor, PAGES } from "../routes.ts";
import { toggleTheme, useTheme } from "../../../utils/theme.ts";

const timeFmt = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });

/** Own component so the 1s tick re-renders only the clock. */
function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return <time className="clock" dateTime={now.toISOString()}>{timeFmt.format(now)}</time>;
}

/** Minimal chrome: breadcrumb path, pill links (real <a>s), clock and theme switch. */
function TabBar() {
  const active = activeValueFor(useLocation().pathname);
  const theme = useTheme();
  const crumb = PAGES.find((p) => p.path === active)?.cmd ?? "404";

  return (
    <header className="topbar noselect">
      <span className="crumb">
        <span className="crumb__root">~/jesus</span>/<b>{crumb}</b>
      </span>
      <nav className="topbar__nav" aria-label="Pages">
        {PAGES.map((p) => (
          <Link key={p.path} to={p.path} className="pill" aria-current={p.path === active ? "page" : undefined}>
            {p.label}
          </Link>
        ))}
      </nav>
      <span className="topbar__end">
        <Clock />
        <button type="button" className="chipbtn" onClick={toggleTheme} aria-pressed={theme === "light"} aria-label="Light mode">
          {theme === "light" ? "☾ dark" : "☀ light"}
        </button>
      </span>
    </header>
  );
}

export default TabBar;

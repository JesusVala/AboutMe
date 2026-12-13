import { Link, useLocation } from "react-router-dom";
import { activeValueFor, PAGES } from "../routes.ts";
import { toggleTheme, useTheme } from "../../../utils/theme.ts";

/** Top chrome: square monogram, mono links (real <a>s) and a sun/moon switch. */
function TabBar() {
  const active = activeValueFor(useLocation().pathname);
  const theme = useTheme();

  return (
    <header className="topbar noselect">
      <Link to="/" className="badge" aria-label="Jesus Valadez, home">JV</Link>
      <nav className="topbar__nav" aria-label="Pages">
        {PAGES.map((p) => (
          <Link key={p.path} to={p.path} className="navlink" aria-current={p.path === active ? "page" : undefined}>
            {p.label}
          </Link>
        ))}
        <button type="button" className="themebtn" onClick={toggleTheme} aria-pressed={theme === "light"} aria-label="Light mode">
          {theme === "light" ? "☾" : "☀"}
        </button>
      </nav>
    </header>
  );
}

export default TabBar;

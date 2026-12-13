import { NavLink, useLocation } from "react-router-dom";
import { activeValueFor, PAGES } from "../routes.ts";

/** Pages behave like open file buffers. */
function TabBar() {
  const active = activeValueFor(useLocation().pathname);
  return (
    <nav className="ide__tabs noselect" aria-label="Open files">
      {PAGES.map((p) => (
        <NavLink
          key={p.path}
          to={p.path}
          end
          className="ide__tab"
          aria-current={active === p.path ? "page" : undefined}
        >
          <span className="ide__tab-dot" aria-hidden="true" />
          {p.file}
        </NavLink>
      ))}
    </nav>
  );
}

export default TabBar;

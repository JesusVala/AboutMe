import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { PondHud } from "../../../components/Pond.tsx";
import AboutInfo from "./AboutInfo.tsx";
import Experience from "./Experience.tsx";
import Education from "./Education.tsx";
import Hobbies from "./Hobbies.tsx";
import { LINKEDIN_URL, PAGES } from "../routes.ts";

const SECTIONS = [
  { id: "about", Body: AboutInfo },
  { id: "experience", Body: Experience },
  { id: "education", Body: Education },
  { id: "hobbies", Body: Hobbies },
];

/** Landing: the pond fills the screen; poem, bio and name float over it; the four profile pages follow as sections. */
function Home() {
  const { pathname } = useLocation();
  const first = useRef(true);
  useEffect(() => { // /experience etc. open this page scrolled to their section
    const id = pathname.replace(/\/+$/, "").slice(1).toLowerCase().replace("aboutme", "about");
    const el = id ? document.getElementById(id) : null;
    const reduce = first.current || globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches; // first load jumps
    first.current = false;
    if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }, [pathname]);

  useEffect(() => { // dim the pond once the hero is behind us, so section text stays readable
    const on = () => document.body.classList.toggle("reading", scrollY > innerHeight * 0.5);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); document.body.classList.remove("reading"); };
  }, []);

  return (
    <div className="home">
      <section className="pondhero" aria-labelledby="page-title">
        <p className="poem">in a sea of noise,<br />swim against the current</p>
        <div className="bio">
          <p className="bio__lead">Software engineer for quiet, fast things.</p>
          <p className="bio__text">
            React front ends, GraphQL APIs and <Link to="/about">AI agents</Link>. Six years across{" "}
            <Link to="/experience">Pinterest, Bosch and Lubtrac</Link>.<br />
            Made slowly, in Guadalajara, for a few good teams.
          </p>
          <p className="bio__links">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">linkedin</a> / <Link to="/work">work</Link> / <Link to="/contactme">contact</Link>
          </p>
        </div>
        <PondHud />
        <h1 id="page-title" className="wordmark" translate="no">Jesus<br />Valadez</h1>
      </section>

      <div className="content">
        {SECTIONS.map(({ id, Body }) => <section key={id} id={id} className="sect"><Body /></section>)}

        <section aria-labelledby="explore">
          <h2 id="explore" className="card__label section-title">More</h2>
          <nav className="tiles" aria-label="Site sections">
            {PAGES.filter((p) => p.path === "/work" || p.path === "/contactme").map((p) => (
              <Link key={p.path} to={p.path} className="tile">
                <span className="tile__path">~/{p.cmd}</span>
                <span className="tile__name">{p.label}</span>
                <span className="tile__blurb">{p.blurb}</span>
              </Link>
            ))}
          </nav>
        </section>
      </div>
    </div>
  );
}

export default Home;

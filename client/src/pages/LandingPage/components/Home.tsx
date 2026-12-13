import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import SpotlightCard from "../../../utils/SpotlightCard.jsx";
import GlitchedComponnent from "../../../components/GlitchedComponnent.tsx";
import AsciiFish from "../../../components/AsciiFish.tsx";
import AboutInfo from "./AboutInfo.tsx";
import Experience from "./Experience.tsx";
import Education from "./Education.tsx";
import Hobbies from "./Hobbies.tsx";
import { LINKEDIN_URL, PAGES, PROJECTS } from "../routes.ts";

const AVATAR = "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="#1b212c"/><circle cx="48" cy="38" r="17" fill="#9ca3af"/><path d="M14 96c3-24 20-34 34-34s31 10 34 34z" fill="#9ca3af"/></svg>`,
);
const SPOT = {
  "--spotlight-card-surface": "var(--surface)",
  "--spotlight-card-border": "var(--line)",
  "--spotlight-card-shadow": "none",
} as React.CSSProperties;

const SECTIONS = [
  { id: "about", Body: AboutInfo },
  { id: "experience", Body: Experience },
  { id: "education", Body: Education },
  { id: "hobbies", Body: Hobbies },
];

/** Landing: full-screen ASCII aquarium, GitHub-style profile card, then about / experience / education / hobbies as sections. */
function Home() {
  const [still, setStill] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { // /experience etc. open this page scrolled to their section
    const id = pathname.replace(/\/+$/, "").slice(1).toLowerCase().replace("aboutme", "about");
    const el = id ? document.getElementById(id) : null;
    const reduce = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }, [pathname]);
  return (
    <div className="page home">
      <section className="landing" aria-labelledby="page-title">
        <AsciiFish paused={still} />
        <div className="landing__grid">
          <div className="landing__intro">
            <div className="hero__path">~/jesus/README.md</div>
            <h1 id="page-title" className="hero__title"><GlitchedComponnent>Jesus Valadez</GlitchedComponnent></h1>
            <p className="hero__sub">Software engineer building web apps, AI tooling and cloud systems in Guadalajara.</p>
            <div className="landing__actions">
              <Link className="btn btn--primary" to="/work">open --work</Link>
              <Link className="btn" to="/experience">experience</Link>
              <button type="button" className="chipbtn" aria-pressed={still} onClick={() => setStill((v) => !v)}>pause background</button>
            </div>
          </div>

          <SpotlightCard
            className="card gh"
            theme="dark"
            spotlightColor="var(--accent)"
            intensity={0.14}
            spotlightSize={280}
            flare={false}
            style={SPOT}
          >
            <div className="gh__top">
              <img className="gh__avatar" src={AVATAR} alt="Placeholder portrait of Jesus Valadez" width={72} height={72} />
              <div>
                <h2 className="gh__name" translate="no">Jesus Valadez</h2>
                <div className="gh__handle" translate="no">@jesusvala</div>
              </div>
            </div>
            <p className="gh__bio">Software Developer II at Pinterest. I bridge creativity and functionality: React, PHP, SQL and AI agents.</p>
            <ul className="gh__tags" aria-label="Skills">
              {["React", "TypeScript", "PHP", "SQL", "Azure"].map((t) => <li key={t}>{t}</li>)}
            </ul>
            <dl className="gh__stats">
              <div><dd>6+</dd><dt>years</dt></div>
              <div><dd>4</dd><dt>companies</dt></div>
              <div><dd>{PROJECTS.length}</dd><dt>projects</dt></div>
            </dl>
            <div className="gh__links">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <Link to="/contactme">Get in touch</Link>
            </div>
          </SpotlightCard>
        </div>
      </section>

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
  );
}

export default Home;

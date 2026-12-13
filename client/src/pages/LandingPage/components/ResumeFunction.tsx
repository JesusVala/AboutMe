import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import SpotlightCard from "../../../utils/SpotlightCard.jsx";
import BranchedMenu from "../../../utils/BranchedMenu.jsx";
import RubberSegment from "../../../utils/RubberSegment.jsx";
import { activeValueFor, LINKEDIN_URL, PAGES } from "../routes.ts";
import { HugeiconsIcon } from "@hugeicons/react";
import { Bookmark01Icon, Linkedin01Icon, Upload01Icon } from "@hugeicons/core-free-icons";
import { Keyword } from "../../../utils/Syntax.tsx";

const MENU = [
  {
    label: "resume/",
    children: PAGES.filter((p) => p.path !== "/contactme").map((p) => ({ value: p.path, label: p.label, icon: p.icon })),
  },
  {
    label: "links/",
    children: [
      { value: LINKEDIN_URL, label: "linkedin", icon: Linkedin01Icon, external: true },
      { value: "/contactme", label: "contact.me", icon: PAGES[4].icon },
    ],
  },
];

// Placeholder portrait (monochrome SVG) — replace with a real photo path.
const AVATAR = "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><rect width="56" height="56" fill="#2a2f3a"/><circle cx="28" cy="22" r="10" fill="#8a94a6"/><path d="M8 56c2-14 12-20 20-20s18 6 20 20z" fill="#8a94a6"/></svg>`,
);

function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") ?? "dark");
  useEffect(() => {
    document.body.classList.toggle("invert", theme === "invert");
    localStorage.setItem("theme", theme);
  }, [theme]);
  return [theme, setTheme] as const;
}

function ResumeFunction() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [theme, setTheme] = useTheme();
  const [saved, setSaved] = useState(false);
  const share = () => navigator.clipboard?.writeText(globalThis.location.href);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  };

  return (
    <>
      <SpotlightCard
        className="slogan profile"
        theme="dark"
        spotlightColor="var(--spot)"
        intensity={0.16}
        spotlightSize={200}
        softness={0.7}
        borderGlow={0.7}
        proximity={60}
        flare={false}
        style={{
          "--spotlight-card-surface": "var(--bg-1)",
          "--spotlight-card-border": "var(--line)",
          "--spotlight-card-shadow": "none",
        }}
      >
        <div className="profile__top">
          <img className="profile__avatar" src={AVATAR} alt="Placeholder portrait of Jesus Valadez" width={56} height={56} />
          <button type="button" className="profile__icon" aria-label="Copy link to this page" onClick={share}>
            <HugeiconsIcon icon={Upload01Icon} size={16} strokeWidth={1.8} />
          </button>
        </div>
        <h2 className="profile__name">Jesus Valadez</h2>
        <p className="profile__role">Software Engineer</p>
        <ul className="profile__tags" aria-label="Skills">
          {["React", "PHP", "SQL", "JS"].map((t) => <li key={t}>{t}</li>)}
        </ul>
        <p className="profile__loop">
          <Keyword>learnNewTech</Keyword>(); <Keyword>buildProjects</Keyword>();{" "}
          <Keyword>deploySolutions</Keyword>();
        </p>
        <dl className="profile__stats">
          <div><dt>Experience</dt><dd>6+ yrs</dd></div>
          <div><dt>Companies</dt><dd>4</dd></div>
          <div><dt>Based in</dt><dd>GDL</dd></div>
        </dl>
        <div className="profile__actions">
          <button type="button" className="profile__cta" onClick={() => navigate("/contactme")}>Get in touch</button>
          <button
            type="button"
            className="profile__icon profile__icon--round"
            aria-label="Save profile"
            aria-pressed={saved}
            onClick={() => setSaved((v) => !v)}
          >
            <HugeiconsIcon icon={Bookmark01Icon} size={16} strokeWidth={1.8} />
          </button>
        </div>
      </SpotlightCard>

      <div className="pane__label"><span>explorer</span></div>
      <div className="explorer">
        <BranchedMenu
          items={MENU}
          defaultOpen={[0, 1]}
          value={activeValueFor(pathname)}
          onSelect={(value: string, item: { external?: boolean }) => {
            if (item.external) globalThis.open(value, "_blank", "noopener");
            else navigate(value);
          }}
          color="var(--text)"
          accentColor="var(--accent)"
          lineColor="var(--line-strong)"
          width={260}
          fontSize={13}
          rowHeight={32}
          drawDuration={220}
          foldDuration={180}
        />
      </div>

      <div className="pane__label"><span>preferences</span></div>
      <div className="prefs">
        <RubberSegment
          items={[{ value: "dark", label: "dark" }, { value: "invert", label: "invert" }]}
          value={theme}
          onChange={(v: string) => setTheme(v)}
          trackColor="var(--bg)"
          thumbColor="var(--accent)"
          textColor="var(--text)"
          activeTextColor="var(--bg)"
          size="sm"
          radius={3}
          inset={2}
          speed={1.4}
          aria-label="Color theme"
        />
        <button type="button" className="btn" onClick={toggleFullscreen}>[fullscreen]</button>
      </div>
    </>
  );
}

export default ResumeFunction;

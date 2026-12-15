import { useState } from "react";
import { Link } from "react-router-dom";
import TiltedCard from "../../../utils/TiltedCard.jsx";
import { Hero, Page } from "./PageShell.tsx";
import { PROJECTS } from "../routes.ts";

/** Game-art placeholder (SVG): replace with a real screenshot by setting imageSrc. */
const placeholder = (hue: number) =>
  "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue} 60% 22%)"/><stop offset="1" stop-color="hsl(${hue + 40} 70% 8%)"/></linearGradient></defs><rect width="480" height="300" fill="url(#g)"/><g fill="hsl(${hue} 90% 65%)" opacity=".85"><rect x="140" y="125" width="200" height="80" rx="40"/></g><g fill="#0b0e14"><rect x="172" y="155" width="36" height="10"/><rect x="185" y="142" width="10" height="36"/><circle cx="286" cy="150" r="9"/><circle cx="312" cy="170" r="9"/></g><text x="240" y="250" fill="#f3f4f6" opacity=".6" font-family="monospace" font-size="16" text-anchor="middle">GAME IMAGE PLACEHOLDER</text></svg>`,
  );

const ART = Object.fromEntries(PROJECTS.map((p) => [p.id, "image" in p ? p.image : placeholder(p.hue)]));

function ProjectCard({ p, index }: { p: (typeof PROJECTS)[number]; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const external = "external" in p ? p.external : undefined;
  const stop = (e: React.MouseEvent) => e.stopPropagation();
  return (
    <div className="projcell">
    <TiltedCard
      imageSrc={ART[p.id]}
      altText={`${p.name} cover`}
      captionText={p.name}
      containerWidth="100%"
      containerHeight="280px"
      imageWidth="100%"
      imageHeight="260px"
      radius={16}
      rotateAmplitude={8}
      scaleOnHover={1.02}
      glare={0.2}
      shadow={0.15}
      introDelay={index * 120}
      flipped={flipped}
      onFlip={setFlipped}
      backContent={
        <div className="proj-face">
          <div className="card__label">{p.id}</div>
          <h2 className="card__title">{p.name}</h2>
          <p className="prose">{p.blurb}</p>
          {external
            ? <a href={external} target="_blank" rel="noopener noreferrer" tabIndex={flipped ? 0 : -1} onClick={stop}>run --demo ↗</a>
            : <Link to={`/demo/${p.id}`} tabIndex={flipped ? 0 : -1} onClick={stop}>run --demo →</Link>}
        </div>
      }
    />
    <button type="button" className="chipbtn" aria-pressed={flipped} onClick={() => setFlipped((v) => !v)}>
      {flipped ? "Hide details" : "Show details"}
    </button>
    </div>
  );
}

function Work() {
  return (
    <Page>
      <Hero file="work" title="Work" subtitle="Flip a card (click, or use Show details) to read it and run the demo." chips={[`${PROJECTS.length} projects`]} />
      <div className="projgrid">
        {PROJECTS.map((p, i) => <ProjectCard key={p.id} p={p} index={i} />)}
      </div>
    </Page>
  );
}

export default Work;

import { useState } from "react";
import TiltedCard from "../../../utils/TiltedCard.jsx";
import { Comment, Keyword, Name } from "../../../utils/Syntax.tsx";

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

type Project = { id: string; name: string; url: string; description: string };

/** Add new projects here; each one becomes a tilted card (front: project, back: description). */
const PROJECTS: Project[] = [
  { id: "01", name: "Game Resume", url: "https://jesusvala.github.io/resumegame/", description: LOREM },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const host = new URL(project.url).host;

  return (
    <div className="proj">
      <TiltedCard
        captionText={project.name}
        altText={`${project.name} project card`}
        containerWidth="100%"
        containerHeight="240px"
        imageWidth="100%"
        imageHeight="220px"
        radius={4}
        rotateAmplitude={8}
        scaleOnHover={1.02}
        glare={0.25}
        shadow={0.15}
        introDelay={index * 120}
        flipped={flipped}
        onFlip={setFlipped}
        backContent={
          <div className="proj-face proj-face--back">
            <div className="proj-face__bar"><span>{project.id}/description.txt</span><span>flip ↺</span></div>
            <p style={{ margin: 0 }}>{project.description}</p>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={flipped ? 0 : -1}
              onClick={(e) => e.stopPropagation()}
            >
              open {host} ↗
            </a>
          </div>
        }
      >
        <div className="proj-face">
          <div className="proj-face__bar"><span>projects/{project.id}</span><span>{host}</span></div>
          <h3 className="proj-face__name"><Name>{project.id}:</Name> {project.name}</h3>
          <span className="proj-face__hint">▸ press Enter / click to read</span>
        </div>
      </TiltedCard>
    </div>
  );
}

function ProjectsLane() {
  return (
    <>
      <div className="pane__label"><span>projects.sh</span><span>{PROJECTS.length} item</span></div>
      <div className="projects">
        <div className="projects__intro">
          <Comment>/* This section is new, so not much to see */</Comment>
          <br />
          <Keyword>$</Keyword> ls ~/projects
        </div>
        {PROJECTS.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        <div className="proj-skeleton" aria-hidden="true">
          <span>// next project…</span>
          <div className="bar" style={{ width: "70%" }} />
          <div className="bar" style={{ width: "45%" }} />
        </div>
      </div>
    </>
  );
}

export default ProjectsLane;

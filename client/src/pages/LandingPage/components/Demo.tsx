import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PROJECTS } from "../routes.ts";
import NotFound from "./NotFound.tsx";

/** Shows a built demo site (client/public/demos/<id>) inside the page. */
function Demo() {
  const { id } = useParams();
  const [loaded, setLoaded] = useState(false);
  const p = PROJECTS.find((x) => x.id === id && !("external" in x));
  if (!p) return <NotFound />;
  const src = `/demos/${p.id}/index.html`;
  return (
    <div className="page demo">
      <h1 className="sr-only">{p.name} demo</h1>
      <div className="demo__bar">
        <Link to="/work" className="chipbtn">← work</Link>
        <span className="hero__path">~/demo/{p.id}</span>
        <a href={src} target="_blank" rel="noopener noreferrer" className="chipbtn">open in new tab ↗</a>
      </div>
      {!loaded && <p className="hero__path" role="status">Loading…</p>}
      <iframe className="demo__frame" src={src} title={`${p.name} demo`} loading="lazy" allow="fullscreen" onLoad={() => setLoaded(true)} />
    </div>
  );
}

export default Demo;

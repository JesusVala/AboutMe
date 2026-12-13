import { ReactNode } from "react";
import GlitchedComponnent from "../../../components/GlitchedComponnent.tsx";

/** Hero card: title / subtitle / chips — the "header block" of every page. */
export function Hero(
  { file, title, subtitle, chips = [] }: { file: string; title: string; subtitle?: string; chips?: string[] },
) {
  return (
    <section className="card card--hero" aria-labelledby="page-title">
      <div className="card__head"><span>{file}</span><span className="card__tag">● open</span></div>
      <div className="hero__main">
        <h1 id="page-title" className="hero__title">
          <GlitchedComponnent>{title}</GlitchedComponnent>
        </h1>
        {subtitle && <p className="hero__sub">{subtitle}</p>}
      </div>
      {chips.length > 0 && (
        <div className="hero__chips">
          {chips.map((c) => <span key={c} className="chip">{c}</span>)}
        </div>
      )}
    </section>
  );
}

/** One division of the page. */
export function Card(
  { title, tag, tone, full, children }: {
    title: string;
    tag?: string;
    tone?: "warn";
    full?: boolean;
    children: ReactNode;
  },
) {
  return (
    <section className={`card${full ? " card--full" : ""}`}>
      <div className="card__head">
        <span>{title}</span>
        {tag && <span className="card__tag" data-tone={tone}>{tag}</span>}
      </div>
      <div className="card__body">{children}</div>
    </section>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return <div className="page">{children}</div>;
}

export function Cards({ children }: { children: ReactNode }) {
  return <div className="cards">{children}</div>;
}

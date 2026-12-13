import { ReactNode } from "react";
import SpotlightCard from "../../../utils/SpotlightCard.jsx";
import GlitchedComponnent from "../../../components/GlitchedComponnent.tsx";

/** Header block of every page: mono path, scrambled headline, calm subtitle, pill chips. */
export function Hero(
  { file, title, subtitle, chips = [] }: { file: string; title: string; subtitle?: string; chips?: string[] },
) {
  return (
    <header className="hero">
      <div className="hero__path">~/jesus/{file}</div>
      <h2 className="hero__title hero__title--sec">
        <GlitchedComponnent>{title}</GlitchedComponnent>
      </h2>
      {subtitle && <p className="hero__sub">{subtitle}</p>}
      {chips.length > 0 && (
        <div className="hero__chips">
          {chips.map((c) => <span key={c} className="chip">{c}</span>)}
        </div>
      )}
    </header>
  );
}

/**
 * One block of the page. `fold` makes it a native <details> (keyboard + a11y for free):
 * technical code stays collapsed until asked for ("open" starts expanded).
 */
export function Card(
  { title, tag, tone, fold, children }: {
    title: string;
    tag?: string;
    tone?: "warn";
    fold?: boolean | "open";
    full?: boolean;
    children: ReactNode;
  },
) {
  const head = (
    <>
      <span>{title}</span>
      {tag && <span className="card__tag" data-tone={tone}>{tag}</span>}
    </>
  );
  return (
    <SpotlightCard
      className="card"
      theme="dark"
      spotlightColor="var(--accent)"
      intensity={0.1}
      spotlightSize={260}
      flare={false}
      style={{ "--spotlight-card-surface": "var(--surface-glass)", "--spotlight-card-border": "var(--line)", "--spotlight-card-shadow": "none" }}
    >
      {fold
        ? (
          <details open={fold === "open"}>
            <summary className="card__label">{head}</summary>
            <div className="card__body">{children}</div>
          </details>
        )
        : (
          <>
            <div className="card__label">{head}</div>
            <div className="card__body">{children}</div>
          </>
        )}
    </SpotlightCard>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return <div className="page">{children}</div>;
}

export function Cards({ children }: { children: ReactNode }) {
  return <div className="cards">{children}</div>;
}

import { AsciiSkeleton } from "ascii-reveal";

/**
 * Skeleton of a page: same divisions as Hero + Cards (PageShell), drawn with
 * ascii-reveal. Used as the Suspense fallback of the lazy-loaded routes.
 */
function Block({ title, lines, seed }: { title: string; lines: number; seed: number }) {
  return (
    <section className="card" aria-hidden="true">
      <div className="card__head"><span>{title}</span></div>
      <div className="card__body">
        <AsciiSkeleton variant="terminal" lines={lines} seed={seed} />
      </div>
    </section>
  );
}

export default function PageSkeleton() {
  return (
    <div className="page" role="status" aria-label="Loading page">
      <section className="card card--hero" aria-hidden="true">
        <div className="card__head"><span>loading…</span></div>
        <div className="hero__main">
          <AsciiSkeleton variant="dither" lines={1} widths={["40%"]} seed={1} />
          <div style={{ height: 8 }} />
          <AsciiSkeleton variant="dither" lines={1} widths={["70%"]} seed={2} />
        </div>
        <div className="hero__chips">
          <AsciiSkeleton variant="braille" lines={1} widths={["60%"]} seed={3} />
        </div>
      </section>
      <div className="cards">
        <Block title="…" lines={7} seed={4} />
        <Block title="…" lines={7} seed={5} />
        <Block title="…" lines={5} seed={6} />
        <Block title="…" lines={5} seed={7} />
      </div>
    </div>
  );
}

import { AsciiSkeleton } from "ascii-reveal";

/** Suspense fallback for the lazy routes: a hero line and two blocks, drawn with ascii-reveal. */
export default function PageSkeleton() {
  return (
    <div className="page" role="status" aria-label="Loading page…">
      <AsciiSkeleton variant="dither" lines={2} widths={["40%", "70%"]} seed={1} />
      <div className="skeleton" aria-hidden="true">
        <AsciiSkeleton variant="terminal" lines={6} seed={4} />
      </div>
      <div className="skeleton" aria-hidden="true">
        <AsciiSkeleton variant="terminal" lines={4} seed={5} />
      </div>
    </div>
  );
}

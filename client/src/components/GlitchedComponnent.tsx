import { ReactNode, useEffect, useRef } from "react";
import { TextEvolutionAnimator } from "../utils/TextGlitchAnimator.tsx";

/**
 * Short decode/scramble reveal. Use ONLY on headings and status labels
 * (never body copy). Skipped under prefers-reduced-motion and finished
 * instantly on the first key press or click.
 */
function GlitchedComponnent(
  props: { children: ReactNode; duration?: number; className?: string },
) {
  const { children, duration = 600, className } = props;
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const animator = new TextEvolutionAnimator(el);
    animator.duration = duration;
    animator.initialize();
    animator.start();

    const skip = () => animator.finalize();
    globalThis.addEventListener("keydown", skip, { once: true });
    globalThis.addEventListener("pointerdown", skip, { once: true });
    return () => {
      globalThis.removeEventListener("keydown", skip);
      globalThis.removeEventListener("pointerdown", skip);
      animator.finalize();
    };
  }, [duration]);

  return <span ref={ref} className={className}>{children}</span>;
}

export default GlitchedComponnent;

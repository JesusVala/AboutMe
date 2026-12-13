import { ReactNode, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PageSkeleton from "./PageSkeleton.tsx";

/**
 * Shows the ASCII skeleton for `ms` on every route change, then reveals the page.
 * Non-blocking: any key press / click skips it; reduced-motion skips it entirely.
 */
export default function RouteGate({ children, ms = 1000 }: { children: ReactNode; ms?: number }) {
  const { pathname } = useLocation();
  const [shownFor, setShownFor] = useState<string | null>(null);
  const reduce = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const ready = reduce || shownFor === pathname;

  useEffect(() => {
    if (reduce) return;
    const done = () => setShownFor(pathname);
    const id = setTimeout(done, ms);
    globalThis.addEventListener("keydown", done, { once: true });
    globalThis.addEventListener("pointerdown", done, { once: true });
    return () => {
      clearTimeout(id);
      globalThis.removeEventListener("keydown", done);
      globalThis.removeEventListener("pointerdown", done);
    };
  }, [pathname, ms, reduce]);

  return ready ? <>{children}</> : <PageSkeleton />;
}

import { KeyboardEvent, PointerEvent, useRef } from "react";

/** Draggable (and arrow-key) divider between panes. Reports pixel deltas. */
function ResizeHandle({ label, onResize }: { label: string; onResize: (delta: number) => void }) {
  const last = useRef<number | null>(null);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    last.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.setAttribute("data-drag", "");
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (last.current === null) return;
    onResize(e.clientX - last.current);
    last.current = e.clientX;
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    last.current = null;
    e.currentTarget.removeAttribute("data-drag");
  };
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") onResize(-16);
    else if (e.key === "ArrowRight") onResize(16);
    else return;
    e.preventDefault();
  };

  return (
    <div
      className="ide__handle"
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      tabIndex={0}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onKeyDown={key}
    />
  );
}

export default ResizeHandle;

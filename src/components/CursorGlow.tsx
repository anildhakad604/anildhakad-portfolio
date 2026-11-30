"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a, button, input, textarea, select, label, [data-cursor]";

/**
 * A soft ring that trails the pointer. It swells over interactive elements, and
 * over anything with `data-cursor-label` it becomes a filled aurora disc showing
 * that label (e.g. "View" on project cards). Fine pointers with motion only.
 */
export default function CursorGlow() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ring || !canHover || reducedMotion) return;

    let targetX = -100;
    let targetY = -100;
    let x = targetX;
    let y = targetY;
    let frame = 0;
    let shown = false;

    const tick = () => {
      x += (targetX - x) * 0.2;
      y += (targetY - y) * 0.2;
      ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (Math.abs(targetX - x) > 0.1 || Math.abs(targetY - y) > 0.1) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    };

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!shown) {
        x = targetX;
        y = targetY;
        ring.style.opacity = "1";
        shown = true;
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const labelled = target?.closest<HTMLElement>("[data-cursor-label]");
      const next = labelled?.dataset.cursorLabel ?? null;
      setLabel(next);
      ring.dataset.mode = next ? "label" : target?.closest(INTERACTIVE) ? "active" : "idle";
    };

    const onLeave = () => {
      ring.style.opacity = "0";
      shown = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      data-mode="idle"
      className="group/cursor pointer-events-none fixed left-0 top-0 z-[65] opacity-0 transition-opacity duration-300"
    >
      <div className="-ml-4 -mt-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 transition-[scale,background-color,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[mode=active]/cursor:scale-[1.6] group-data-[mode=active]/cursor:border-accent group-data-[mode=active]/cursor:bg-accent/10 group-data-[mode=label]/cursor:scale-[2.8] group-data-[mode=label]/cursor:border-transparent group-data-[mode=label]/cursor:bg-linear-to-br group-data-[mode=label]/cursor:from-accent group-data-[mode=label]/cursor:to-accent-3">
        <span className="scale-[0.36] font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-bg opacity-0 transition-opacity duration-300 group-data-[mode=label]/cursor:opacity-100">
          {label}
        </span>
      </div>
    </div>
  );
}

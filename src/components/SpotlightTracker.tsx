"use client";

import { useEffect } from "react";

/**
 * One document-level pointer listener that feeds `--mx` / `--my` (pointer
 * position relative to the element) to whichever `[data-spotlight]` element
 * is under the cursor. Cards and the hero use these for cursor-following glows,
 * so sections can stay server components.
 */
export default function SpotlightTracker() {
  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reducedMotion) return;

    let frame = 0;
    let lastEvent: PointerEvent | null = null;

    const update = () => {
      frame = 0;
      const event = lastEvent;
      if (!event) return;
      let el = (event.target as Element | null)?.closest<HTMLElement>("[data-spotlight]");
      while (el) {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        el.style.setProperty("--my", `${event.clientY - rect.top}px`);
        el = el.parentElement?.closest<HTMLElement>("[data-spotlight]") ?? null;
      }
    };

    const onMove = (event: PointerEvent) => {
      lastEvent = event;
      if (!frame) frame = requestAnimationFrame(update);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}

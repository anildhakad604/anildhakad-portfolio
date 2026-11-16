"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, input, textarea, select, label, [data-cursor]";

/**
 * A soft gold ring that trails the pointer and swells over interactive elements.
 * Only runs on fine pointers with motion allowed; the native cursor is untouched.
 */
export default function CursorGlow() {
  const ringRef = useRef<HTMLDivElement>(null);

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
      x += (targetX - x) * 0.18;
      y += (targetY - y) * 0.18;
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
      ring.dataset.active = target?.closest(INTERACTIVE) ? "true" : "false";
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
      data-active="false"
      className="group/cursor pointer-events-none fixed left-0 top-0 z-[65] opacity-0 transition-opacity duration-300"
    >
      <div className="-ml-5 -mt-5 h-10 w-10 rounded-full border border-accent/60 transition-[scale,background-color,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[active=true]/cursor:scale-[1.7] group-data-[active=true]/cursor:border-accent group-data-[active=true]/cursor:bg-accent/10" />
    </div>
  );
}

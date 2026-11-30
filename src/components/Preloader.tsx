"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const DURATION = 1500;

/**
 * First-visit intro: a counter runs to 100 while the name rises in, then the
 * panel wipes upward to reveal the page. Only shows when the inline head script
 * flagged `html.preloading` (once per session, never with reduced motion).
 * While it's up, page animations are held on their first frame via CSS.
 */
export default function Preloader() {
  const [state, setState] = useState<"idle" | "exit" | "done">("idle");
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    // No intro queued: the overlay stays display:none via CSS, nothing to run.
    if (!root.classList.contains("preloading")) return;

    document.body.style.overflow = "hidden";
    let frame = 0;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      if (countRef.current) countRef.current.textContent = String(Math.round(eased * 100)).padStart(3, "0");
      if (t < 1) {
        frame = requestAnimationFrame(step);
        return;
      }
      try {
        sessionStorage.setItem("intro-seen", "1");
      } catch {}
      setState("exit");
      // Release the page animations as the curtain starts lifting.
      root.classList.remove("preloading");
      document.body.style.overflow = "";
    };

    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove("preloading");
      document.body.style.overflow = "";
    };
  }, []);

  if (state === "done") return null;

  return (
    <div
      aria-hidden="true"
      data-state={state}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && state === "exit") setState("done");
      }}
      className="preloader fixed inset-0 z-[95] flex-col justify-between bg-bg px-[clamp(1.25rem,4.5vw,7rem)] py-10"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-accent)_16%,transparent)_0%,transparent_60%)]" />
      </div>

      <div className="relative flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.3em] text-ink-faint">
        <span>Portfolio — {new Date().getFullYear()}</span>
        <span>Indore, IN</span>
      </div>

      <div className="relative">
        <p className="overflow-hidden font-display text-[clamp(2.75rem,9vw,11rem)] font-medium leading-[0.9] tracking-[-0.05em] text-ink">
          <span className="reveal-words is-visible block">
            <span className="split-word">
              <span className="split-word-inner" style={{ "--i": 0 } as CSSProperties}>
                Anil
              </span>
            </span>{" "}
            <span className="split-word">
              <span className="split-word-inner" style={{ "--i": 1 } as CSSProperties}>
                Kumar
              </span>
            </span>{" "}
            <span className="split-word">
              <span className="split-word-inner" style={{ "--i": 2 } as CSSProperties}>
                <span className="accent-word text-aurora">Dhakad</span>
              </span>
            </span>
          </span>
        </p>
      </div>

      <div className="relative">
        <div className="flex items-end justify-between gap-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink-faint">Full-stack .NET developer</span>
          <span className="font-display text-[clamp(3rem,7vw,7rem)] font-light leading-none tracking-[-0.04em] text-ink tabular-nums">
            <span ref={countRef}>000</span>
          </span>
        </div>
        <div className="mt-6 h-px w-full bg-line">
          <div className="preloader-bar h-full w-full bg-linear-to-r from-accent via-accent-2 to-accent-3" />
        </div>
      </div>
    </div>
  );
}

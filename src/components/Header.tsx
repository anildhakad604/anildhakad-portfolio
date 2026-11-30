"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { navLinks, profile } from "@/lib/data";
import Container from "@/components/ui/Container";

const ease = "ease-[cubic-bezier(0.16,1,0.3,1)]";
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Glass once scrolled; slide away when scrolling down, back when scrolling up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 320);
        lastY = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));

    // Clear the highlight when back at the hero.
    const hero = document.getElementById("top");
    const heroObserver = hero
      ? new IntersectionObserver(([entry]) => entry.isIntersecting && setActiveId(""), {
          rootMargin: "-45% 0px -45% 0px",
        })
      : null;
    if (hero) heroObserver?.observe(hero);

    return () => {
      observer.disconnect();
      heroObserver?.disconnect();
    };
  }, []);

  // The pill indicator follows the hovered link, falling back to the active section.
  const measure = useCallback(() => {
    const id = hoverId ?? activeId;
    const link = id ? linkRefs.current[id] : null;
    const nav = navRef.current;
    if (!link || !nav) {
      setIndicator((prev) => ({ ...prev, visible: false }));
      return;
    }
    const navBox = nav.getBoundingClientRect();
    const box = link.getBoundingClientRect();
    setIndicator({ left: box.left - navBox.left, width: box.width, visible: true });
  }, [hoverId, activeId]);

  useIsoLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-700 ${ease} ${
          hidden && !open ? "-translate-y-[120%]" : "translate-y-0"
        }`}
      >
        <div className="animate-header-in">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-bg via-bg/70 to-transparent transition-opacity duration-500 ${
              scrolled ? "opacity-100" : "opacity-0"
            }`}
          />
          <Container className="relative flex h-20 items-center justify-between gap-6 sm:h-24">
            <a href="#top" className="group flex items-center gap-3 text-ink" onClick={() => setOpen(false)}>
              <span
                aria-hidden="true"
                className="border-aurora relative flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.03] font-serif text-[17px] italic text-ink transition-transform duration-700 group-hover:rotate-[360deg]"
              >
                AD
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[15px] font-semibold tracking-[-0.02em]">{profile.name}</span>
                <span className="mt-1 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint sm:block">
                  .NET · Full-stack
                </span>
              </span>
            </a>

            <nav
              ref={navRef}
              aria-label="Primary"
              onMouseLeave={() => setHoverId(null)}
              className="glass relative hidden items-center rounded-full p-1.5 lg:flex"
            >
              <span
                aria-hidden="true"
                className={`absolute top-1.5 bottom-1.5 rounded-full bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[left,width,opacity] duration-500 ${ease} ${
                  indicator.visible ? "opacity-100" : "opacity-0"
                }`}
                style={{ left: indicator.left, width: indicator.width }}
              />
              {navLinks.map((link) => {
                const id = link.href.slice(1);
                const isActive = activeId === id;
                return (
                  <a
                    key={link.href}
                    ref={(el) => {
                      linkRefs.current[id] = el;
                    }}
                    href={link.href}
                    onMouseEnter={() => setHoverId(id)}
                    onFocus={() => setHoverId(id)}
                    onBlur={() => setHoverId(null)}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300 xl:px-5 ${
                      isActive || hoverId === id ? "text-ink" : "text-ink-soft"
                    }`}
                  >
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute left-1/2 top-1 h-1 w-1 -translate-x-1/2 rounded-full bg-accent-3 shadow-[0_0_8px_var(--color-accent-3)]"
                      />
                    ) : null}
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <a
                href={profile.resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="border-aurora group inline-flex items-center gap-2 rounded-full bg-white/[0.03] px-5 py-2.5 text-[13px] font-medium text-ink backdrop-blur-md transition-colors duration-500 hover:bg-white/[0.08]"
              >
                Resume
                <span
                  aria-hidden="true"
                  className={`inline-block transition-transform duration-500 ${ease} group-hover:-translate-y-0.5 group-hover:translate-x-0.5`}
                >
                  ↗
                </span>
              </a>
            </div>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="glass relative z-10 flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full lg:hidden"
            >
              <span
                className={`h-px w-5 bg-ink transition-transform duration-500 ${ease} ${
                  open ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-5 bg-ink transition-transform duration-500 ${ease} ${
                  open ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </Container>
        </div>
      </header>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-40 overflow-hidden bg-bg transition-[clip-path] duration-[900ms] ${ease} lg:hidden ${
          open ? "[clip-path:circle(150%_at_calc(100%-2.75rem)_3rem)]" : "[clip-path:circle(0%_at_calc(100%-2.75rem)_3rem)]"
        }`}
      >
        <div
          aria-hidden="true"
          className="animate-aurora-a pointer-events-none absolute -right-1/3 -top-1/4 h-[70vh] w-[70vh] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-accent)_22%,transparent)_0%,transparent_65%)]"
        />
        <Container className="relative flex h-full flex-col justify-between pb-10 pt-28">
          <nav aria-label="Mobile" className="flex flex-col">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`group flex items-baseline gap-4 border-b border-line py-4 text-[clamp(2rem,8vw,3.25rem)] font-medium tracking-[-0.04em] text-ink transition-[opacity,transform] duration-700 ${ease}`}
                style={{
                  transitionDelay: open ? `${150 + i * 60}ms` : "0ms",
                  opacity: open ? 1 : 0,
                  transform: open ? "translateY(0)" : "translateY(28px)",
                }}
              >
                <span className="font-mono text-[11px] tracking-[0.2em] text-accent">0{i + 1}</span>
                <span className="transition-transform duration-500 group-hover:translate-x-2">{link.label}</span>
              </a>
            ))}
          </nav>
          <a
            href={profile.resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={`border-aurora rounded-full bg-white/[0.03] px-4 py-4 text-center text-[14px] font-medium text-ink transition-[opacity,transform] duration-700 ${ease}`}
            style={{
              transitionDelay: open ? `${150 + navLinks.length * 60}ms` : "0ms",
              opacity: open ? 1 : 0,
              transform: open ? "translateY(0)" : "translateY(28px)",
            }}
          >
            Download Resume ↗
          </a>
        </Container>
      </div>
    </>
  );
}

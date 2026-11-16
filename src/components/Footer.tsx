import Container from "@/components/ui/Container";
import { navLinks, profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-band text-band-text">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/60 to-transparent" />
      <Container className="flex flex-col gap-12 pt-20 pb-10 sm:pt-24">
        <div className="flex flex-col justify-between gap-12 sm:flex-row">
          <div className="max-w-sm">
            <a href="#top" className="group inline-flex items-center gap-3 text-band-text">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 font-display text-base font-semibold italic text-gold-light transition-colors duration-500 group-hover:bg-gold group-hover:text-band"
              >
                AD
              </span>
              <span className="font-display text-2xl font-semibold tracking-tight">
                Anil Kumar Dhakad<span className="text-gold">.</span>
              </span>
            </a>
            <p className="mt-5 text-sm leading-relaxed text-band-text/60">
              Full-stack .NET developer based in {profile.city}.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:flex sm:gap-20">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold-light/80">Site</p>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-sm text-band-text/70 transition-colors duration-300 hover:text-gold-light">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold-light/80">Elsewhere</p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-band-text/70 transition-colors duration-300 hover:text-gold-light"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-band-text/70 transition-colors duration-300 hover:text-gold-light"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm text-band-text/70 transition-colors duration-300 hover:text-gold-light"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="select-none text-center font-display text-[13vw] font-medium italic leading-none tracking-tight text-transparent [-webkit-text-stroke:1px_color-mix(in_srgb,var(--color-gold)_45%,transparent)] lg:text-[9.5rem]"
        >
          Anil Dhakad
        </p>

        <div className="flex flex-col gap-3 border-t border-band-text/10 pt-6 text-xs text-band-text/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Anil Kumar Dhakad. All rights reserved.</p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS.</p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-gold-light/80 transition-colors hover:text-gold-light"
          >
            Back to top
            <span aria-hidden="true" className="inline-block transition-transform duration-500 group-hover:-translate-y-1">
              ↑
            </span>
          </a>
        </div>
      </Container>
    </footer>
  );
}

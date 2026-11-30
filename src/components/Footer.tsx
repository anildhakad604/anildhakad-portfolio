import Container from "@/components/ui/Container";
import { navLinks, profile } from "@/lib/data";

const linkClass = "link-underline text-[15px] text-ink-soft transition-colors duration-300 hover:text-ink";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden border-t border-line bg-bg">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="animate-aurora-b pointer-events-none absolute -bottom-1/2 left-1/2 -z-10 h-[40rem] w-[80rem] max-w-[160vw] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,color-mix(in_srgb,var(--color-accent)_18%,transparent)_0%,transparent_65%)]"
      />

      <Container className="flex flex-col gap-16 pb-10 pt-20 sm:pt-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6 lg:col-span-5">
            <p className="text-[clamp(1.75rem,2.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.035em] text-ink">
              Got an API that needs to <span className="accent-word text-aurora">hold up</span>? Let&rsquo;s talk.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="link-underline mt-6 inline-block font-mono text-[13px] tracking-wide text-ink-soft hover:text-ink"
            >
              {profile.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 md:col-span-6 md:justify-self-end md:gap-24 lg:col-span-7">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-faint">Sitemap</p>
              <ul className="mt-5 space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className={linkClass}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-faint">Elsewhere</p>
              <ul className="mt-5 space-y-3">
                <li>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a href={profile.resumeHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Resume ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="sd-rise">
          <p
            aria-hidden="true"
            className="select-none whitespace-nowrap text-center text-[clamp(3.5rem,15.5vw,22rem)] font-semibold leading-[0.8] tracking-[-0.07em] text-transparent [background-clip:text] [-webkit-background-clip:text] bg-linear-to-b from-white/[0.14] to-white/0"
          >
            Anil Dhakad
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-line pt-6 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Anil Kumar Dhakad. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inset-0 rounded-full bg-accent-3/60" />
              <span className="relative h-2 w-2 rounded-full bg-accent-3" />
            </span>
            Designed &amp; built in {profile.city} with Next.js
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-ink-soft transition-colors hover:text-ink"
          >
            Back to top
            <span
              aria-hidden="true"
              className="glass flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-500 group-hover:-translate-y-1"
            >
              ↑
            </span>
          </a>
        </div>
      </Container>
    </footer>
  );
}

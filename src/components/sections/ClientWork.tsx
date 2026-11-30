import Container from "@/components/ui/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectShot from "@/components/ProjectShot";
import { clientWork } from "@/lib/data";

/** Editorial rhythm on xl: rows alternate between two wide cards and three narrower ones. */
function isWide(index: number) {
  return index % 5 < 2;
}

export default function ClientWork() {
  return (
    <section id="client-work" className="relative border-t border-line py-28 sm:py-40">
      <Container>
        <SectionHeading
          index="03"
          eyebrow="Client Work"
          title="Live production sites — personal builds and agency work alike."
          accentWords={["Live", "production"]}
          description="A mix of independent projects and client work delivered with the team at ASharp Infotech — e-commerce, automotive, travel, hospitality, education, and nonprofit — each one a real, running site rather than a demo."
        />

        <div className="mt-16 grid gap-x-6 gap-y-14 sm:mt-24 md:grid-cols-2 xl:grid-cols-6 xl:gap-x-8 xl:gap-y-20">
          {clientWork.map((item, i) => {
            const wide = isWide(i);
            return (
              <Reveal
                as="div"
                key={item.domain}
                delay={(wide ? i % 5 : (i % 5) - 2) * 110}
                className={wide ? "xl:col-span-3" : "xl:col-span-2"}
              >
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${item.name} — opens in a new tab`}
                  data-cursor-label="View"
                  className="group block"
                >
                  <div className="sd-zoom">
                    <ProjectShot
                      src={item.screenshot}
                      alt={item.screenshotAlt}
                      domain={item.domain}
                      sizes={wide ? "(min-width: 1280px) 50vw, (min-width: 768px) 50vw, 100vw" : "(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"}
                    />
                  </div>
                  <div className="mt-6 flex items-start justify-between gap-6 px-1">
                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[11px] tracking-[0.2em] text-ink-faint">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="h-px w-6 bg-line-strong transition-[width,background-color] duration-500 group-hover:w-10 group-hover:bg-accent" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">{item.category}</span>
                      </div>
                      <h3
                        className={`mt-3 font-medium tracking-[-0.035em] text-ink transition-colors duration-300 ${
                          wide ? "text-[clamp(1.75rem,2.4vw,2.6rem)]" : "text-[clamp(1.5rem,1.8vw,2rem)]"
                        }`}
                      >
                        {item.name}
                      </h3>
                      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{item.description}</p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ink-soft transition-[background-color,border-color,color,rotate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:border-transparent group-hover:bg-ink group-hover:text-bg"
                    >
                      ↑
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

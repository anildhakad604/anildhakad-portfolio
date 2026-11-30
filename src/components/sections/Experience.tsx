import Container from "@/components/ui/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="relative border-t border-line bg-bg-soft py-28 sm:py-40">
      <Container>
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Where I've worked, and what I actually did there."
          accentWords={["worked,"]}
        />

        <div className="relative mt-16 sm:mt-24">
          {/* Track + a fill that grows with scroll (static gradient where scroll timelines aren't supported). */}
          <div aria-hidden="true" className="absolute bottom-0 left-[7px] top-2 w-px bg-line md:left-[calc(33.333%-0.5px)]">
            <div className="sd-fill-y h-full w-full bg-linear-to-b from-accent via-accent-2 to-accent-3" />
          </div>

          {experience.map((job, i) => {
            const isCurrent = job.period.includes("Present");
            return (
              <div key={job.company} className="group relative grid gap-8 pb-16 pl-10 last:pb-0 md:grid-cols-3 md:gap-0 md:pl-0">
                {/* Node */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center md:left-[calc(33.333%-7.5px)]"
                >
                  {isCurrent ? <span className="animate-pulse-ring absolute inset-0 rounded-full bg-accent/50" /> : null}
                  <span className="relative h-[15px] w-[15px] rounded-full border-2 border-accent bg-bg transition-colors duration-500 group-hover:bg-accent" />
                </span>

                <Reveal as="div" delay={i * 120} className="md:pr-14">
                  <div className="md:sticky md:top-32">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">{job.period}</p>
                      {isCurrent ? (
                        <span className="rounded-full border border-accent-3/30 bg-accent-3/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-accent-3">
                          Now
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-4 text-[clamp(1.6rem,2.2vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.035em] text-ink">
                      {job.role}
                    </h3>
                    <p className="mt-3 text-[15px] font-medium text-ink-soft">{job.company}</p>
                    <p className="text-sm text-ink-faint">{job.location}</p>
                  </div>
                </Reveal>

                <Reveal as="div" delay={i * 120 + 120} className="md:col-span-2 md:pl-14">
                  <ul data-spotlight className="spotlight divide-y divide-line rounded-3xl px-6 sm:px-8">
                    {job.points.map((point, j) => (
                      <li key={point} className="flex gap-5 py-5 text-[15px] leading-relaxed text-ink-soft sm:text-base">
                        <span className="mt-0.5 font-mono text-[11px] text-ink-faint">{String(j + 1).padStart(2, "0")}</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

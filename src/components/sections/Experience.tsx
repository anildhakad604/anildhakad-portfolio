import Container from "@/components/ui/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="border-b border-line bg-paper-dim py-28 sm:py-36">
      <Container>
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Where I've worked, and what I actually did there."
          accentWords={["worked,"]}
        />

        <div className="relative mt-16 pl-9 sm:pl-14">
          <Reveal
            as="span"
            variant="line-y"
            className="absolute left-[5px] top-1.5 bottom-3 w-px bg-linear-to-b from-accent via-accent/40 to-line"
          />

          {experience.map((job, i) => {
            const isCurrent = job.period.includes("Present");
            const isFirst = i === 0;
            const isLast = i === experience.length - 1;
            return (
              <Reveal
                as="div"
                key={job.company}
                delay={i * 150}
                className={`group relative grid gap-5 border-line sm:grid-cols-[240px_1fr] sm:gap-12 ${
                  isFirst ? "pb-12 pt-0" : "py-12"
                } ${isLast ? "" : "border-b"}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-9 flex h-[11px] w-[11px] items-center justify-center sm:-left-14 ${
                    isFirst ? "top-0.5" : "top-[3.125rem]"
                  }`}
                >
                  {isCurrent ? <span className="animate-pulse-ring absolute inset-0 rounded-full bg-accent/50" /> : null}
                  <span className="relative h-[11px] w-[11px] rounded-full border border-accent bg-paper-dim transition-colors duration-500 group-hover:bg-accent" />
                </span>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent">{job.period}</p>
                  <h3 className="mt-3 font-display text-[1.75rem] font-medium leading-tight text-ink">{job.role}</h3>
                  <p className="mt-2 text-sm font-medium text-ink-soft">{job.company}</p>
                  <p className="text-sm text-ink-faint">{job.location}</p>
                </div>
                <ul className="space-y-4 sm:pt-7">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-4 text-[15px] leading-relaxed text-ink-soft">
                      <span className="mt-[0.7rem] h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

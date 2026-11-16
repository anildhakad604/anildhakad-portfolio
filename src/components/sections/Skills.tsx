import type { CSSProperties } from "react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line bg-paper-dim py-28 sm:py-36">
      <Container>
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="The stack I reach for, grouped by what it's actually for."
          accentWords={["stack"]}
        />

        <div className="mt-16 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
          {skillGroups.map((group, i) => (
            <div
              key={group.title}
              className={`group relative bg-paper-dim p-8 transition-colors duration-700 hover:bg-paper sm:p-10 ${
                group.featured ? "sm:col-span-2" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-linear-to-r from-accent via-gold-light to-accent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />
              <Reveal as="div" delay={(i % 2) * 120}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-2xl font-medium text-ink sm:text-[1.7rem]">{group.title}</h3>
                    {group.featured ? (
                      <span className="rounded-full border border-accent/50 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-accent">
                        Focus area
                      </span>
                    ) : null}
                  </div>
                  <span className="font-display text-2xl italic text-ghost lining-nums transition-colors duration-500 group-hover:text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-faint">{group.description}</p>
                <Reveal as="ul" variant="stagger" delay={200} className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill, j) => (
                    <li
                      key={skill}
                      style={{ "--i": j } as CSSProperties}
                      className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-[13px] text-ink-soft transition-[border-color,color,translate] duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
                    >
                      {skill}
                    </li>
                  ))}
                </Reveal>
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

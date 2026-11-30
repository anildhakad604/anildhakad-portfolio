import type { CSSProperties } from "react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillGroups } from "@/lib/data";

/**
 * Bento layout on a 4-column grid (xl): the first group is wide, the featured
 * group fills the rest of its row. On md it falls back to two columns.
 */
function spanFor(index: number, featured?: boolean) {
  if (featured) return "md:col-span-2 xl:col-span-3";
  if (index === 0) return "md:col-span-2 xl:col-span-2";
  return "";
}

export default function Skills() {
  return (
    <section id="skills" className="relative border-t border-line bg-bg-soft py-28 sm:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[40rem] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,color-mix(in_srgb,var(--color-accent-2)_9%,transparent),transparent)]"
      />
      <Container className="relative">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="The stack I reach for, grouped by what it's actually for."
          accentWords={["stack"]}
        />

        <div className="mt-16 grid gap-4 sm:mt-20 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, i) => (
            <Reveal
              as="div"
              key={group.title}
              delay={(i % 4) * 90}
              className={`${spanFor(i, group.featured)} h-full`}
            >
              <div
                data-spotlight
                className={`spotlight group flex h-full flex-col overflow-hidden rounded-3xl p-7 sm:p-9 ${
                  group.featured ? "bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-accent)_9%,var(--color-surface)),var(--color-bg-soft)_60%)]" : ""
                }`}
              >
                {group.featured ? (
                  <div
                    aria-hidden="true"
                    className="animate-aurora-a pointer-events-none absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-accent-3)_18%,transparent)_0%,transparent_70%)]"
                  />
                ) : null}

                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-ink-faint transition-colors duration-500 group-hover:text-accent">
                    {String(i + 1).padStart(2, "0")} / {String(skillGroups.length).padStart(2, "0")}
                  </span>
                  {group.featured ? (
                    <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
                      Focus area
                    </span>
                  ) : null}
                </div>

                <h3
                  className={`mt-10 font-medium tracking-[-0.035em] text-ink ${
                    group.featured || i === 0 ? "text-[clamp(2rem,2.8vw,3rem)]" : "text-[clamp(1.6rem,2vw,2.1rem)]"
                  }`}
                >
                  {group.title}
                </h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-soft">{group.description}</p>

                <Reveal as="ul" variant="stagger" delay={200} className="mt-auto flex flex-wrap gap-2 pt-8">
                  {group.skills.map((skill, j) => (
                    <li
                      key={skill}
                      style={{ "--i": j } as CSSProperties}
                      className="rounded-full border border-line bg-white/[0.025] px-3.5 py-1.5 text-[13px] text-ink-soft transition-[border-color,color,background-color,translate] duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/10 hover:text-ink"
                    >
                      {skill}
                    </li>
                  ))}
                </Reveal>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

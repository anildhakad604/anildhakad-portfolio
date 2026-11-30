import Container from "@/components/ui/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/lib/data";

const ease = "ease-[cubic-bezier(0.16,1,0.3,1)]";

export default function Services() {
  // The featured service leads as a large card; the rest follow as interactive rows.
  const featured = services.find((service) => service.featured);
  const rest = services.filter((service) => !service.featured);

  return (
    <section id="services" className="relative border-t border-line py-28 sm:py-40">
      <Container>
        <SectionHeading
          index="05"
          eyebrow="Services"
          title="What I can take off your plate."
          accentWords={["plate."]}
          description="Freelance, contract, or full-time — the shape of the engagement matters less than having one person who can own a feature from database to browser."
        />

        {featured ? (
          <Reveal as="div" delay={100} className="mt-16 sm:mt-24">
            <div
              data-spotlight
              className="spotlight group relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-accent)_14%,var(--color-surface)),var(--color-bg-soft)_55%)] p-8 sm:p-12 xl:p-16"
            >
              <div
                aria-hidden="true"
                className="animate-aurora-a pointer-events-none absolute -right-32 -top-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-accent-3)_20%,transparent)_0%,transparent_65%)]"
              />
              <div
                aria-hidden="true"
                className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,#000,transparent_70%)]"
              />

              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
                  Focus area
                </span>
                <span className="font-mono text-[11px] tracking-[0.2em] text-ink-faint">
                  {String(services.indexOf(featured) + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-7">
                  <h3 className="text-[clamp(2rem,3.6vw,4rem)] font-medium leading-[1.02] tracking-[-0.045em] text-ink">
                    {featured.title.includes(" & ") ? (
                      <>
                        {featured.title.split(" & ")[0]} <span className="accent-word text-aurora">&amp;</span>{" "}
                        {featured.title.split(" & ").slice(1).join(" & ")}
                      </>
                    ) : (
                      featured.title
                    )}
                  </h3>
                  <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{featured.description}</p>
                </div>
                <ul className="space-y-3 self-end lg:col-span-5">
                  {featured.points.map((point) => (
                    <li
                      key={point}
                      className="glass flex items-center gap-4 rounded-2xl px-5 py-4 text-[15px] text-ink transition-transform duration-500 hover:translate-x-1"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-accent to-accent-3 text-[12px] text-bg">
                        ✓
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ) : null}

        <ul className="mt-6 border-b border-line">
          {rest.map((service, i) => (
            <Reveal as="li" key={service.title} delay={i * 80} className="border-t border-line">
              <div className="group relative isolate grid gap-6 overflow-hidden py-10 sm:py-12 lg:grid-cols-12 lg:items-start lg:gap-10">
                {/* Hover wash that sweeps in from the left. */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 -z-10 origin-left scale-x-0 bg-linear-to-r from-accent/[0.07] via-accent-2/[0.04] to-transparent transition-transform duration-700 ${ease} group-hover:scale-x-100`}
                />
                <span className="font-mono text-[12px] tracking-[0.2em] text-ink-faint transition-colors duration-500 group-hover:text-accent lg:col-span-1 lg:pt-3">
                  {String(services.indexOf(service) + 1).padStart(2, "0")}
                </span>
                <h3
                  className={`text-[clamp(1.75rem,2.8vw,3.1rem)] font-medium leading-[1.05] tracking-[-0.04em] text-ink transition-transform duration-700 ${ease} group-hover:translate-x-3 lg:col-span-5`}
                >
                  {service.title}
                </h3>
                <div className="lg:col-span-5 lg:pt-2">
                  <p className="text-[15px] leading-relaxed text-ink-soft sm:text-base">{service.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="rounded-full border border-line px-3 py-1 text-[12px] text-ink-soft transition-colors duration-500 group-hover:border-line-strong"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <span
                  aria-hidden="true"
                  className={`hidden h-12 w-12 items-center justify-center justify-self-end rounded-full border border-line text-ink-soft transition-[background-color,border-color,color,rotate] duration-500 ${ease} group-hover:rotate-45 group-hover:border-transparent group-hover:bg-ink group-hover:text-bg lg:col-span-1 lg:flex`}
                >
                  ↑
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

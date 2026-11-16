import Container from "@/components/ui/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="border-b border-line py-28 sm:py-36">
      <Container>
        <SectionHeading
          index="05"
          eyebrow="Services"
          title="What I can take off your plate."
          accentWords={["plate."]}
          description="Freelance, contract, or full-time — the shape of the engagement matters less than having one person who can own a feature from database to browser."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {services.map((service, i) => {
            const featured = Boolean(service.featured);
            return (
              <Reveal
                as="div"
                key={service.title}
                delay={(i % 2) * 120}
                className={`group relative overflow-hidden border p-8 transition-[border-color,translate,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 sm:p-10 ${
                  featured
                    ? "lux-corners lux-corners-inset border-band bg-band text-band-text hover:shadow-[0_40px_80px_-40px_rgba(17,14,10,0.6)] sm:col-span-2"
                    : "border-line bg-paper hover:border-accent/40 hover:shadow-[0_30px_60px_-36px_rgba(134,102,41,0.35)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-linear-to-r from-accent via-gold-light to-accent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
                {featured ? (
                  <span
                    aria-hidden="true"
                    className="animate-drift pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-gold)_28%,transparent)_0%,transparent_70%)]"
                  />
                ) : null}

                <div className="relative flex items-start justify-between gap-4">
                  <span
                    className={`font-display text-6xl font-medium italic leading-none lining-nums ${
                      featured ? "text-gold" : "text-outline transition-colors duration-500 group-hover:text-accent/15"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {featured ? (
                    <span className="rounded-full border border-gold-light/50 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-gold-light">
                      Focus area
                    </span>
                  ) : null}
                </div>

                <div className={`relative ${featured ? "mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14" : "mt-8"}`}>
                  <div>
                    <h3
                      className={`font-display font-medium leading-tight ${
                        featured ? "text-3xl text-band-text sm:text-4xl" : "text-[1.75rem] text-ink"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`mt-4 text-[15px] leading-relaxed ${featured ? "text-band-text/75" : "text-ink-soft"}`}
                    >
                      {service.description}
                    </p>
                  </div>
                  <ul className={`space-y-2.5 ${featured ? "lg:border-l lg:border-band-text/15 lg:pl-10 lg:pt-1" : "mt-6"}`}>
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className={`flex gap-3 text-sm ${featured ? "text-band-text/85" : "text-ink-soft"}`}
                      >
                        <span aria-hidden="true" className={featured ? "text-gold-light" : "text-accent"}>
                          ✦
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { education, profile } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="border-b border-line py-28 sm:py-36">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="About"
          title="A developer who works across the whole stack, by necessity and by choice."
          accentWords={["whole", "stack,"]}
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <Reveal as="div" delay={150} className="space-y-6 text-base leading-[1.8] text-ink-soft">
            <p className="text-lg text-ink first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[4.6rem] first-letter:font-semibold first-letter:italic first-letter:leading-[0.8] first-letter:text-accent">
              {profile.summary}
            </p>
            <p>
              My work has mostly lived at the intersection of an ASP.NET Core backend and whatever front end a
              project calls for — Next.js and React most recently, Angular in an earlier role. That range came
              from projects that needed a full slice shipped end to end, not from choosing breadth over depth.
              The backend — API design, EF Core, layered architecture, and lately payment integrations — is
              still where I default to and where I want to keep going deeper.
            </p>
            <p>I&rsquo;m based in {profile.location}.</p>
          </Reveal>

          <div>
            <Reveal as="div" delay={200} className="group relative max-w-[280px]">
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 border border-accent/50 transition-[translate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-hover:translate-y-2"
              />
              <div className="relative border border-line bg-paper-dim">
                <Reveal as="div" variant="curtain" delay={250} className="relative aspect-[4/5] w-full overflow-hidden">
                  <div className="curtain-img absolute inset-0">
                    <Image
                      src={profile.photo}
                      alt={profile.name}
                      fill
                      sizes="280px"
                      className="object-cover transition-[scale,filter] duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] [filter:saturate(0.9)] group-hover:scale-[1.04] group-hover:[filter:saturate(1)]"
                      priority
                    />
                  </div>
                </Reveal>
                <div className="border-t border-line px-5 py-4">
                  <p className="font-display text-lg font-semibold text-ink">{profile.name}</p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">{profile.role}</p>
                </div>
              </div>
            </Reveal>

            <Reveal as="div" delay={300}>
              <h3 className="mt-14 font-display text-2xl font-medium text-ink">Education</h3>
              <ul className="mt-6 space-y-7 border-l border-accent/30 pl-7">
                {education.map((item) => (
                  <li key={item.degree} className="relative">
                    <span
                      className="absolute -left-[32px] top-1.5 h-2 w-2 rotate-45 border border-accent bg-paper"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">{item.period}</p>
                    <p className="mt-1.5 font-display text-xl font-medium text-ink">{item.degree}</p>
                    <p className="mt-0.5 text-sm text-ink-soft">{item.school}</p>
                    <p className="mt-0.5 text-sm text-ink-faint">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

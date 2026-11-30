import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { education, profile } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-40">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="About"
          title="A developer who works across the whole stack, by necessity and by choice."
          accentWords={["whole", "stack,"]}
        />

        <div className="mt-16 grid gap-14 sm:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* Portrait */}
          <div className="lg:col-span-4 xl:col-span-3">
            <Reveal as="div" delay={150} className="group relative mx-auto max-w-[260px] sm:max-w-[300px] lg:mx-0">
              <div className="sd-parallax [--parallax:6%]">
                <div className="border-aurora relative rounded-[1.75rem] bg-surface p-2">
                  <Reveal
                    as="div"
                    variant="curtain"
                    delay={250}
                    className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.35rem]"
                  >
                    <div className="curtain-img absolute inset-0">
                      <Image
                        src={profile.photo}
                        alt={profile.name}
                        fill
                        sizes="300px"
                        className="object-cover transition-[scale,filter] duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] [filter:grayscale(0.35)_contrast(1.05)] group-hover:scale-[1.04] group-hover:[filter:grayscale(0)_contrast(1)]"
                        priority
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-bg/70 via-transparent to-transparent" />
                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-base font-semibold tracking-[-0.02em] text-ink">{profile.name}</p>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
                          {profile.role}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </div>

              {/* Floating chips */}
              <div className="glass animate-float absolute -right-6 top-8 hidden rounded-2xl px-4 py-3 sm:block lg:-right-10">
                <p className="text-xl font-medium tracking-[-0.04em] text-ink">
                  2<span className="text-aurora">+</span> yrs
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink-faint">in production</p>
              </div>
              <div className="glass absolute -left-4 bottom-24 hidden items-center gap-2 rounded-full px-4 py-2 text-[12px] text-ink-soft [animation:float_8s_ease-in-out_-3s_infinite] sm:flex lg:-left-8">
                <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-accent-3">
                  <path d="M8 0a5.5 5.5 0 0 0-5.5 5.5C2.5 9.6 8 16 8 16s5.5-6.4 5.5-10.5A5.5 5.5 0 0 0 8 0Zm0 7.75a2.25 2.25 0 1 1 0-4.5 2.25 2.25 0 0 1 0 4.5Z" />
                </svg>
                {profile.city}
              </div>
            </Reveal>
          </div>

          {/* Copy + education */}
          <div className="lg:col-span-8 xl:col-span-9">
            <Reveal
              as="p"
              delay={150}
              className="text-[clamp(1.35rem,2vw,2.1rem)] font-medium leading-[1.35] tracking-[-0.025em] text-ink"
            >
              {profile.summary}
            </Reveal>

            <div className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-2 md:gap-14">
              <Reveal as="p" delay={200} className="text-[15px] leading-[1.8] text-ink-soft sm:text-base">
                My work has mostly lived at the intersection of an ASP.NET Core backend and whatever front end a
                project calls for — Next.js and React most recently, Angular in an earlier role. That range came from
                projects that needed a full slice shipped end to end, not from choosing breadth over depth.
              </Reveal>
              <Reveal as="p" delay={280} className="text-[15px] leading-[1.8] text-ink-soft sm:text-base">
                The backend — API design, EF Core, layered architecture, and lately payment integrations — is still
                where I default to and where I want to keep going deeper. I&rsquo;m based in {profile.location}.
              </Reveal>
            </div>

            <Reveal as="div" delay={300} className="mt-16">
              <div className="flex items-center gap-4">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.28em] text-ink-faint">Education</h3>
                <Reveal as="span" variant="line" delay={350} className="h-px flex-1 origin-left bg-line" />
              </div>
              <ul className="mt-6 grid gap-4 md:grid-cols-2">
                {education.map((item) => (
                  <li key={item.degree} data-spotlight className="spotlight rounded-2xl p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{item.period}</p>
                      <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-ink-soft">
                        {item.detail}
                      </span>
                    </div>
                    <p className="mt-5 text-xl font-medium leading-snug tracking-[-0.025em] text-ink">{item.degree}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-faint">{item.school}</p>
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

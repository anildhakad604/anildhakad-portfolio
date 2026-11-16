import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";
import CountUp from "@/components/CountUp";
import Marquee from "@/components/Marquee";
import RotatingBadge from "@/components/RotatingBadge";
import { clientWork, profile } from "@/lib/data";

const stack = [
  { label: "Core stack", value: "C# · ASP.NET Core 9" },
  { label: "Data", value: "SQL Server · MySQL" },
  { label: "Front end", value: "Next.js · React" },
  { label: "Ships to", value: "IIS · Vercel" },
];

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden border-b border-line pt-32 sm:pt-44">
      {/* Ambient gold light — gradients only, no filters, so it stays cheap to animate. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-drift absolute -right-[10%] -top-[20%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-gold)_22%,transparent)_0%,transparent_65%)]" />
        <div className="animate-drift-reverse absolute -bottom-[30%] -left-[15%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-gold-light)_20%,transparent)_0%,transparent_65%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/40 to-transparent" />
      </div>

      <Container>
        <div className="grid gap-16 pb-20 sm:pb-28 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
          <div>
            <Reveal as="div" className="flex items-center gap-4">
              <Reveal as="span" variant="line" delay={150} className="inline-block h-px w-12 origin-left bg-accent" />
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
                {profile.role} — {profile.city}
              </span>
            </Reveal>

            <Reveal
              as="h1"
              variant="words"
              delay={120}
              className="mt-8 font-display text-[3.4rem] font-medium leading-[0.95] tracking-[-0.015em] text-ink text-balance sm:text-7xl lg:text-[5.5rem]"
            >
              <SplitText
                text="I build backend systems that hold up, and the interfaces on top of them."
                accentWords={["hold", "up", "interfaces"]}
              />
            </Reveal>

            <Reveal as="p" delay={700} className="mt-9 max-w-xl text-lg leading-relaxed text-ink-soft">
              {profile.tagline}
            </Reveal>

            <Reveal as="div" delay={850} className="mt-11 flex flex-col gap-4 sm:flex-row">
              <Magnetic strength={0.3}>
                <Button href="#client-work">View Client Work</Button>
              </Magnetic>
              <Magnetic strength={0.3}>
                <Button href="#contact" variant="secondary">
                  Get in Touch
                </Button>
              </Magnetic>
            </Reveal>

            <Reveal
              as="dl"
              delay={1000}
              className="mt-16 grid gap-6 border-t border-line pt-7 sm:grid-cols-[auto_auto] sm:justify-start sm:gap-14"
            >
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-faint">Currently</dt>
                <dd className="mt-1.5 text-sm text-ink">Junior Full-Stack .NET Developer @ ASharp Infotech</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-faint">Based in</dt>
                <dd className="mt-1.5 text-sm text-ink">{profile.city}</dd>
              </div>
            </Reveal>
          </div>

          <Reveal as="div" delay={450} className="relative lg:pt-6">
            <RotatingBadge
              text="Full-Stack Developer ✦ Indore ✦ "
              className="absolute -right-3 -top-14 z-10 hidden sm:block lg:-right-8 lg:-top-10"
            />

            <div className="lux-corners border border-line bg-paper/70 p-7 backdrop-blur-sm sm:p-9">
              <div className="grid grid-cols-2 gap-6 border-b border-line pb-8">
                <div>
                  <p className="font-display text-6xl font-medium leading-none text-ink lining-nums">
                    <CountUp value={2} />
                    <span className="text-gold">+</span>
                  </p>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-faint">Years experience</p>
                </div>
                <div>
                  <p className="font-display text-6xl font-medium leading-none text-ink lining-nums">
                    <CountUp value={clientWork.length} />
                  </p>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-faint">Live client sites</p>
                </div>
              </div>

              <dl className="divide-y divide-line font-mono text-[13px]">
                {stack.map((row) => (
                  <div key={row.label} className="group flex items-center justify-between gap-4 py-4">
                    <dt className="text-ink-faint">{row.label}</dt>
                    <dd className="text-ink transition-colors duration-300 group-hover:text-accent">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </Container>

      <Reveal as="div" delay={1100}>
        <Marquee />
      </Reveal>
    </section>
  );
}

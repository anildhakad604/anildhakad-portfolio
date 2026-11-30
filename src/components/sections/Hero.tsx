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
  { label: "Core", value: "C# · ASP.NET Core 9" },
  { label: "Data", value: "SQL Server · MySQL" },
  { label: "Front end", value: "Next.js · React" },
  { label: "Ships to", value: "IIS · Vercel" },
];

export default function Hero() {
  return (
    <section id="top" data-spotlight className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* Background: aurora blobs, blueprint grid, and a glow that follows the cursor. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora-a absolute -right-[10%] -top-[25%] h-[55vmax] w-[55vmax] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-accent)_28%,transparent)_0%,transparent_62%)]" />
        <div className="animate-aurora-b absolute -left-[15%] top-[20%] h-[45vmax] w-[45vmax] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-accent-2)_20%,transparent)_0%,transparent_62%)]" />
        <div className="animate-aurora-c absolute -bottom-[25%] right-[15%] h-[40vmax] w-[40vmax] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-accent-3)_14%,transparent)_0%,transparent_62%)]" />
        <div className="bg-grid absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(600px_circle_at_var(--mx,70%)_var(--my,30%),color-mix(in_srgb,var(--color-accent)_10%,transparent),transparent_60%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-bg to-transparent" />
      </div>

      <div className="sd-hero-out flex flex-1 flex-col">
        <Container className="flex flex-1 flex-col justify-center pb-16 pt-32 sm:pb-20 sm:pt-40">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <Reveal as="div" className="flex flex-wrap items-center gap-3">
              <span className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 text-[13px] text-ink-soft">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-ring absolute inset-0 rounded-full bg-accent-3/60" />
                  <span className="relative h-2 w-2 rounded-full bg-accent-3 shadow-[0_0_10px_var(--color-accent-3)]" />
                </span>
                Available for freelance &amp; full-time roles
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-ink-faint">
                {profile.role} — {profile.city}
              </span>
            </Reveal>

            <Reveal as="div" delay={500} className="hidden md:block">
              <RotatingBadge text="Full-stack developer ✦ Indore ✦ " className="animate-float" />
            </Reveal>
          </div>

          <Reveal
            as="h1"
            variant="words"
            delay={120}
            className="mt-10 max-w-[19ch] font-display text-[clamp(2.75rem,7vw,10rem)] font-medium leading-[0.94] tracking-[-0.055em] text-ink sm:mt-12"
          >
            <SplitText
              text="I build backend systems that hold up, and the interfaces on top of them."
              accentWords={["hold", "up,", "interfaces"]}
            />
          </Reveal>

          <div className="mt-12 grid gap-12 sm:mt-16 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-5">
              <Reveal as="p" delay={700} className="max-w-xl text-[17px] leading-relaxed text-ink-soft sm:text-lg">
                {profile.tagline}
              </Reveal>
              <Reveal as="div" delay={850} className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Magnetic strength={0.3}>
                  <Button href="#client-work">View client work</Button>
                </Magnetic>
                <Magnetic strength={0.3}>
                  <Button href="#contact" variant="secondary">
                    Get in touch
                  </Button>
                </Magnetic>
              </Reveal>
            </div>

            <Reveal as="div" delay={1000} className="lg:col-span-7 lg:justify-self-end">
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
                <div className="bg-bg/80 p-5 backdrop-blur-md sm:p-6">
                  <p className="text-[clamp(2.25rem,3.4vw,3.75rem)] font-medium leading-none tracking-[-0.05em] text-ink">
                    <CountUp value={2} />
                    <span className="text-aurora">+</span>
                  </p>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-faint">Years shipping</p>
                </div>
                <div className="bg-bg/80 p-5 backdrop-blur-md sm:p-6">
                  <p className="text-[clamp(2.25rem,3.4vw,3.75rem)] font-medium leading-none tracking-[-0.05em] text-ink">
                    <CountUp value={clientWork.length} />
                  </p>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-faint">Live client sites</p>
                </div>
                <div className="col-span-2 bg-bg/80 p-5 backdrop-blur-md sm:p-6">
                  <dl className="grid grid-cols-2 gap-x-6 gap-y-3 font-mono text-[12px]">
                    {stack.map((row) => (
                      <div key={row.label}>
                        <dt className="text-[10px] uppercase tracking-[0.2em] text-ink-faint">{row.label}</dt>
                        <dd className="mt-1 text-ink">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal as="div" delay={1200} className="mt-14 hidden items-center gap-3 sm:flex">
            <span className="flex h-9 w-6 justify-center rounded-full border border-line-strong pt-2">
              <span className="animate-scroll-dot h-1.5 w-1 rounded-full bg-ink-soft" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-faint">Scroll to explore</span>
          </Reveal>
        </Container>
      </div>

      <Reveal as="div" delay={1100}>
        <Marquee />
      </Reveal>
    </section>
  );
}

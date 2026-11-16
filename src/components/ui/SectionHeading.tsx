import Reveal from "@/components/Reveal";
import SplitText from "@/components/ui/SplitText";

export default function SectionHeading({
  index,
  title,
  eyebrow,
  description,
  accentWords,
  align = "left",
}: {
  index: string;
  title: string;
  eyebrow: string;
  description?: string;
  accentWords?: readonly string[];
  align?: "left" | "center";
}) {
  return (
    <div className={`relative isolate max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <span
        aria-hidden="true"
        className={`text-outline pointer-events-none absolute -top-[5.75rem] -z-10 select-none font-display text-[6.5rem] font-medium italic leading-none lining-nums sm:-top-[7.6rem] sm:text-[9rem] ${
          align === "center" ? "left-1/2 -translate-x-1/2" : "-left-1 sm:-left-3"
        }`}
      >
        {index}
      </span>

      <Reveal as="div" className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-accent ${
        align === "center" ? "justify-center" : ""
      }`}>
        <Reveal as="span" variant="line" className="inline-block h-px w-10 origin-left bg-accent" />
        <span>{eyebrow}</span>
      </Reveal>

      <Reveal
        as="h2"
        variant="words"
        delay={80}
        className="mt-5 font-display text-[2.6rem] font-medium leading-[1.05] tracking-[-0.01em] text-ink text-balance sm:text-6xl"
      >
        <SplitText text={title} accentWords={accentWords} />
      </Reveal>

      {description ? (
        <Reveal as="p" delay={300} className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft">
          {description}
        </Reveal>
      ) : null}
    </div>
  );
}

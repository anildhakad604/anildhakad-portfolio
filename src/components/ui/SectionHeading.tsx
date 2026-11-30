import Reveal from "@/components/Reveal";
import SplitText from "@/components/ui/SplitText";

/**
 * Section opener: an indexed eyebrow pill, a large fluid heading with word-mask
 * reveal, and (on wide screens) the description set beside it.
 */
export default function SectionHeading({
  index,
  title,
  eyebrow,
  description,
  accentWords,
}: {
  index: string;
  title: string;
  eyebrow: string;
  description?: string;
  accentWords?: readonly string[];
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
      <div className={description ? "lg:col-span-8" : "lg:col-span-10"}>
        <Reveal
          as="div"
          className="inline-flex items-center gap-3 rounded-full border border-line bg-white/[0.02] py-1.5 pl-1.5 pr-4 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-soft"
        >
          <span className="rounded-full bg-linear-to-r from-accent to-accent-3 px-2.5 py-1 text-[10px] font-medium tracking-[0.1em] text-bg">
            {index}
          </span>
          {eyebrow}
        </Reveal>

        <Reveal
          as="h2"
          variant="words"
          delay={80}
          className="mt-7 font-display text-[clamp(2.4rem,4.8vw,6.25rem)] font-medium leading-[0.98] tracking-[-0.04em] text-ink text-balance"
        >
          <SplitText text={title} accentWords={accentWords} />
        </Reveal>
      </div>

      {description ? (
        <Reveal
          as="p"
          delay={300}
          className="max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base lg:col-span-4 lg:justify-self-end lg:pb-3"
        >
          {description}
        </Reveal>
      ) : null}
    </div>
  );
}

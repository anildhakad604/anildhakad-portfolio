/** Circular, slowly turning text seal — purely decorative. */
export default function RotatingBadge({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div aria-hidden="true" className={`relative h-32 w-32 ${className}`}>
      <svg viewBox="0 0 120 120" className="animate-spin-slow h-full w-full">
        <defs>
          <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-accent font-mono text-[9px] uppercase">
          {/* textLength spreads the phrase evenly around the full circumference (2π × 46 ≈ 289). */}
          <textPath href="#badge-circle" textLength="286" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 bg-paper font-display text-xl italic text-accent">
        .NET
      </span>
    </div>
  );
}

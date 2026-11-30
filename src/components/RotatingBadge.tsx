/** Circular, slowly turning text seal — purely decorative. */
export default function RotatingBadge({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div aria-hidden="true" className={`relative h-36 w-36 ${className}`}>
      <div className="absolute inset-2 rounded-full bg-bg/60 backdrop-blur-md" />
      <svg viewBox="0 0 120 120" className="animate-spin-slow relative h-full w-full">
        <defs>
          <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
          <linearGradient id="badge-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--color-accent)" />
            <stop offset="100%" stopColor="var(--color-accent-3)" />
          </linearGradient>
        </defs>
        <text fill="url(#badge-gradient)" className="font-mono text-[8.5px] uppercase">
          {/* textLength spreads the phrase evenly around the full circumference (2π × 46 ≈ 289). */}
          <textPath href="#badge-circle" textLength="286" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="border-aurora absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface font-serif text-xl italic text-ink">
        .NET
      </span>
    </div>
  );
}

import { marqueeItems } from "@/lib/data";

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {marqueeItems.map((item, i) => (
        <li key={item} className="flex items-center">
          <span
            className={`px-8 text-[clamp(1.75rem,3.2vw,3.5rem)] font-medium tracking-[-0.04em] transition-colors duration-500 sm:px-12 ${
              i % 2 === 0 ? "text-ink/85 hover:text-ink" : "accent-word text-ink-faint hover:text-ink"
            }`}
          >
            {item}
          </span>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-accent sm:h-6 sm:w-6">
            <path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
          </svg>
        </li>
      ))}
    </ul>
  );
}

/** Endless, slowly drifting band of the core stack. Pauses on hover. */
export default function Marquee() {
  return (
    <div className="marquee overflow-hidden border-y border-line bg-bg-soft/60 py-7 backdrop-blur-sm sm:py-9">
      <div className="marquee-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}

import { marqueeItems } from "@/lib/data";

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {marqueeItems.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-8 font-display text-3xl italic text-ink-soft sm:px-10 sm:text-4xl">{item}</span>
          <span aria-hidden="true" className="text-sm text-accent">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Endless, slowly drifting band of the core stack. Pauses on hover. */
export default function Marquee() {
  return (
    <div className="marquee overflow-hidden border-t border-line py-6">
      <div className="marquee-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}

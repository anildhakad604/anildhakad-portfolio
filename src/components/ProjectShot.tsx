import Image from "next/image";

type ProjectShotProps = {
  src: string;
  alt: string;
  domain: string;
  sizes?: string;
  className?: string;
};

/** Screenshot in a minimal browser frame. Zooms gently and reveals a "Visit" chip on hover (via parent `group`). */
export default function ProjectShot({
  src,
  alt,
  domain,
  sizes = "(min-width: 1280px) 50vw, (min-width: 768px) 50vw, 100vw",
  className = "",
}: ProjectShotProps) {
  return (
    <div
      className={`overflow-hidden rounded-[1.25rem] border border-line bg-surface p-1.5 transition-[border-color,box-shadow] duration-700 group-hover:border-accent/40 group-hover:shadow-[0_40px_100px_-40px_color-mix(in_srgb,var(--color-accent)_55%,transparent)] ${className}`}
    >
      <div className="flex items-center gap-1.5 px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-white/15 transition-colors duration-500 group-hover:bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-white/15 transition-colors delay-75 duration-500 group-hover:bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-white/15 transition-colors delay-150 duration-500 group-hover:bg-[#28c840]" />
        <span className="mx-auto flex max-w-[60%] items-center gap-1.5 truncate rounded-full bg-white/[0.04] px-3 py-1 font-mono text-[10px] tracking-wide text-ink-faint">
          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-2.5 w-2.5 shrink-0 fill-current">
            <path d="M8 1a3.5 3.5 0 0 0-3.5 3.5V6H4a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-.5V4.5A3.5 3.5 0 0 0 8 1Zm2 5H6V4.5a2 2 0 1 1 4 0V6Z" />
          </svg>
          <span className="truncate">{domain}</span>
        </span>
        <span className="w-[34px]" />
      </div>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[0.9rem] bg-bg-soft">
        <div className="shot-settle absolute inset-0">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            className="object-cover object-top transition-[scale,filter] duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] [filter:saturate(0.85)_brightness(0.92)] group-hover:scale-[1.05] group-hover:[filter:saturate(1)_brightness(1)]"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-bg/80 via-bg/10 to-transparent opacity-60 transition-opacity duration-700 group-hover:opacity-90"
        />
        <span
          aria-hidden="true"
          className="glass absolute bottom-4 left-4 inline-flex translate-y-3 items-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink opacity-0 transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100"
        >
          Visit live site <span className="text-accent-3">↗</span>
        </span>
      </div>
    </div>
  );
}

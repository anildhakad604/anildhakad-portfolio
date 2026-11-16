import Image from "next/image";

type ProjectShotProps = {
  src: string;
  alt: string;
  domain: string;
  className?: string;
};

export default function ProjectShot({ src, alt, domain, className = "" }: ProjectShotProps) {
  return (
    <div
      className={`overflow-hidden border border-line bg-paper transition-[border-color,box-shadow] duration-700 group-hover:border-accent/50 group-hover:shadow-[0_30px_60px_-30px_rgba(134,102,41,0.45)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-line bg-paper-dim px-4 py-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-ghost" />
        <span className="h-1.5 w-1.5 rounded-full bg-ghost" />
        <span className="h-1.5 w-1.5 rounded-full bg-ghost" />
        <span className="ml-2 truncate font-mono text-[10px] tracking-wide text-ink-faint">{domain}</span>
      </div>
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <div className="shot-settle absolute inset-0">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-[scale] duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-band/70 via-band/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-4 left-4 inline-flex translate-y-3 items-center gap-2 rounded-full border border-gold-light/40 bg-band/60 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-band-text opacity-0 backdrop-blur-sm transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100"
        >
          Visit site <span className="text-gold-light">↗</span>
        </span>
      </div>
    </div>
  );
}

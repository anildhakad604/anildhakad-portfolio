import Container from "@/components/ui/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectShot from "@/components/ProjectShot";
import { clientWork } from "@/lib/data";

export default function ClientWork() {
  return (
    <section id="client-work" className="border-b border-line py-28 sm:py-36">
      <Container>
        <SectionHeading
          index="03"
          eyebrow="Client Work"
          title="Live production sites — personal builds and agency work alike."
          accentWords={["Live", "production"]}
          description="A mix of independent projects and client work delivered with the team at ASharp Infotech — e-commerce, automotive, travel, hospitality, education, and nonprofit — each one a real, running site rather than a demo."
        />

        <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {clientWork.map((item, i) => (
            <Reveal as="div" key={item.domain} delay={(i % 3) * 120}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${item.name} — opens in a new tab`}
                className="group block"
              >
                <ProjectShot src={item.screenshot} alt={item.screenshotAlt} domain={item.domain} />
                <div className="mt-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-ink-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">{item.category}</span>
                  </div>
                  <h3 className="mt-2 flex items-center gap-2 font-display text-2xl font-medium text-ink transition-colors duration-300 group-hover:text-accent">
                    {item.name}
                    <span
                      aria-hidden="true"
                      className="inline-block -translate-x-1 text-base opacity-0 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:opacity-100"
                    >
                      ↗
                    </span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.description}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

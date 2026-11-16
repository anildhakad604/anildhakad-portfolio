import Container from "@/components/ui/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-paper-dim py-28 sm:py-36">
      <div
        aria-hidden="true"
        className="animate-drift-reverse pointer-events-none absolute -right-40 bottom-0 -z-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-gold)_16%,transparent)_0%,transparent_65%)]"
      />
      <Container>
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Have a project in mind, or a role to fill?"
          accentWords={["project"]}
          description="Send a message here, or reach me directly — I typically reply within a day."
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal as="div" delay={150} className="divide-y divide-line border-y border-line">
            <div className="py-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-faint">Email</p>
              <a
                href={`mailto:${profile.email}`}
                className="link-underline mt-2 inline-block break-all font-display text-2xl text-ink lining-nums hover:text-accent sm:text-[1.7rem]"
              >
                {profile.email}
              </a>
            </div>
            <div className="py-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-faint">Phone</p>
              <a
                href={`tel:${profile.phoneHref}`}
                className="link-underline mt-2 inline-block font-display text-2xl text-ink lining-nums hover:text-accent sm:text-[1.7rem]"
              >
                {profile.phone}
              </a>
            </div>
            <div className="py-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-faint">Location</p>
              <p className="mt-2 font-display text-2xl text-ink sm:text-[1.7rem]">{profile.location}</p>
            </div>
            <div className="flex gap-8 py-6">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline font-mono text-[11px] uppercase tracking-[0.22em] text-ink hover:text-accent"
              >
                GitHub ↗
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline font-mono text-[11px] uppercase tracking-[0.22em] text-ink hover:text-accent"
              >
                LinkedIn ↗
              </a>
            </div>
          </Reveal>

          <Reveal as="div" delay={250} className="lux-corners border border-line bg-paper p-7 sm:p-10">
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

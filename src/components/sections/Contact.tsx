import Container from "@/components/ui/Container";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/ui/SplitText";
import ContactForm from "@/components/ContactForm";
import { profile } from "@/lib/data";

const detailLabel = "font-mono text-[10px] uppercase tracking-[0.25em] text-ink-faint";

export default function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden border-t border-line py-28 sm:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora-c absolute -right-[10%] top-[10%] h-[45vmax] w-[45vmax] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-accent)_16%,transparent)_0%,transparent_62%)]" />
        <div className="animate-aurora-b absolute -left-[10%] bottom-0 h-[35vmax] w-[35vmax] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-accent-3)_10%,transparent)_0%,transparent_62%)]" />
      </div>

      <Container>
        <Reveal
          as="div"
          className="inline-flex items-center gap-3 rounded-full border border-line bg-white/[0.02] py-1.5 pl-1.5 pr-4 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-soft"
        >
          <span className="rounded-full bg-linear-to-r from-accent to-accent-3 px-2.5 py-1 text-[10px] font-medium tracking-[0.1em] text-bg">
            06
          </span>
          Contact
        </Reveal>

        <Reveal
          as="h2"
          variant="words"
          delay={80}
          className="mt-8 max-w-[16ch] text-[clamp(2.75rem,7vw,9.5rem)] font-medium leading-[0.95] tracking-[-0.055em] text-ink"
        >
          <SplitText text="Have a project in mind, or a role to fill?" accentWords={["project", "role"]} />
        </Reveal>

        <div className="mt-16 grid gap-12 sm:mt-24 lg:grid-cols-12 lg:gap-16">
          <Reveal as="div" delay={150} className="flex flex-col lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
              Send a message here, or reach me directly — I typically reply within a day.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="group mt-10 inline-flex items-center gap-4 self-start"
            >
              <span className="break-all text-[clamp(1.35rem,2.2vw,2.25rem)] font-medium tracking-[-0.035em] text-ink">
                <span className="link-underline pb-1 group-hover:[background-size:100%_1px]">{profile.email}</span>
              </span>
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ink-soft transition-[background-color,border-color,color,rotate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:border-transparent group-hover:bg-ink group-hover:text-bg"
              >
                ↑
              </span>
            </a>

            <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              <div className="bg-bg/80 p-5 backdrop-blur-md">
                <dt className={detailLabel}>Phone</dt>
                <dd className="mt-2">
                  <a href={`tel:${profile.phoneHref}`} className="link-underline text-[15px] text-ink">
                    {profile.phone}
                  </a>
                </dd>
              </div>
              <div className="bg-bg/80 p-5 backdrop-blur-md">
                <dt className={detailLabel}>Based in</dt>
                <dd className="mt-2 text-[15px] text-ink">{profile.city}</dd>
              </div>
              <div className="bg-bg/80 p-5 backdrop-blur-md">
                <dt className={detailLabel}>GitHub</dt>
                <dd className="mt-2">
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-underline text-[15px] text-ink">
                    Tutorial-git-lab ↗
                  </a>
                </dd>
              </div>
              <div className="bg-bg/80 p-5 backdrop-blur-md">
                <dt className={detailLabel}>LinkedIn</dt>
                <dd className="mt-2">
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline text-[15px] text-ink">
                    anil-dhakad ↗
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal as="div" delay={250} className="lg:col-span-7">
            <div data-spotlight className="spotlight rounded-[2rem] p-6 sm:p-10 xl:p-12">
              <div className="mb-8 flex items-center justify-between gap-4">
                <p className="text-xl font-medium tracking-[-0.03em] text-ink sm:text-2xl">Start a conversation</p>
                <span className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint sm:inline-flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-3 shadow-[0_0_8px_var(--color-accent-3)]" />
                  Replies within 24h
                </span>
              </div>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

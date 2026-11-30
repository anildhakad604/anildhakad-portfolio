"use client";

import { useState, type FormEvent } from "react";
import Magnetic from "@/components/Magnetic";
import { profile } from "@/lib/data";

const fieldClass =
  "peer w-full rounded-xl border border-line bg-white/[0.02] px-4 pb-3 pt-7 text-[15px] text-ink outline-none transition-[border-color,background-color,box-shadow] duration-500 placeholder:text-transparent hover:border-line-strong focus:border-accent/60 focus:bg-white/[0.04] focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-accent)_12%,transparent)] focus-visible:outline-none";
const labelClass =
  "pointer-events-none absolute left-4 top-[1.1rem] origin-left font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint transition-[transform,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] peer-focus:-translate-y-2.5 peer-focus:scale-[0.85] peer-focus:text-accent peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-[0.85]";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const message = String(form.get("message") ?? "");

    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="relative">
          <input id="name" name="name" type="text" required autoComplete="name" placeholder="Name" className={fieldClass} />
          <label htmlFor="name" className={labelClass}>
            Your name
          </label>
        </div>
        <div className="relative">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Email"
            className={fieldClass}
          />
          <label htmlFor="email" className={labelClass}>
            Email address
          </label>
        </div>
      </div>

      <div className="relative">
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Message"
          className={`${fieldClass} block resize-y`}
        />
        <label htmlFor="message" className={labelClass}>
          Tell me about the project
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-5 pt-3">
        <Magnetic strength={0.3}>
          <button
            type="submit"
            className="group relative isolate inline-flex items-center gap-3 rounded-full px-8 py-4 text-[14px] font-medium text-bg transition-transform duration-500 active:scale-[0.97]"
          >
            <span aria-hidden="true" className="btn-halo" />
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-linear-to-r from-accent via-accent-2 to-accent-3 transition-[filter] duration-500 group-hover:brightness-110"
            />
            <span className="relative">Send message</span>
            <span
              aria-hidden="true"
              className="relative inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-rotate-45"
            >
              →
            </span>
          </button>
        </Magnetic>
        {status === "sent" ? (
          <p className="text-sm text-ink-faint" role="status">
            Opening your email client — feel free to send it straight from there.
          </p>
        ) : null}
      </div>
    </form>
  );
}

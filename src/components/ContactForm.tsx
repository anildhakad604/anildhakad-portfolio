"use client";

import { useState, type FormEvent } from "react";
import Magnetic from "@/components/Magnetic";
import { profile } from "@/lib/data";

const fieldClass =
  "peer mt-2 w-full border-0 border-b border-line bg-transparent px-0 py-3 text-[15px] text-ink outline-none transition-colors duration-300 focus:border-accent focus-visible:outline-none";
const labelClass = "font-mono text-[10px] uppercase tracking-[0.25em] text-ink-faint";

function FocusLine() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] peer-focus:scale-x-100"
    />
  );
}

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
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <div className="relative">
            <input id="name" name="name" type="text" required autoComplete="name" className={fieldClass} />
            <FocusLine />
          </div>
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <div className="relative">
            <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
            <FocusLine />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <div className="relative">
          <textarea id="message" name="message" required rows={5} className={`${fieldClass} block resize-y`} />
          <FocusLine />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-5 pt-2">
        <Magnetic strength={0.3}>
          <button
            type="submit"
            className="group relative isolate inline-flex items-center gap-3 overflow-hidden rounded-full border border-ink bg-ink px-8 py-4 text-[13px] font-medium uppercase tracking-[0.16em] text-paper transition-colors duration-500 hover:border-accent"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 translate-y-full rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
            />
            Send Message
            <span aria-hidden="true" className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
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

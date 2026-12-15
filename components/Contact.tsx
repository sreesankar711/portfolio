"use client";

import { profile } from "@/data/portfolio";
import { saveContact } from "@/app/contact-action";
import { ArrowUp, Check, Copy, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

const label =
  "block min-w-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted";
const field =
  "mt-2 block w-full rounded-xl border border-ink/20 bg-ink/5 px-4 py-3 text-base font-normal tracking-normal normal-case text-ink placeholder:text-muted focus:border-accent focus:outline-2 focus:outline-accent/30";

export default function Contact() {
  const year = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (year.current)
      year.current.textContent = String(new Date().getFullYear());
  }, []);

  const [copyStatus, setCopyStatus] = useState("");
  const [status, setStatus] = useState("idle");
  const pending = status === "sending";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const result = await saveContact(new FormData(form));
      if (result === "saved") form.reset();
      setStatus(result);
    } catch {
      setStatus("error");
    }
  }

  useEffect(() => {
    if (!copyStatus) return;
    const timer = window.setTimeout(() => setCopyStatus(""), 3000);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  async function copyContact(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(`${label} copied!`);
    } catch {
      setCopyStatus(`Select the ${label} and copy it manually.`);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto flex min-h-dvh w-full max-w-360 snap-start snap-always flex-col px-5 pt-20 sm:px-8 sm:pt-24 lg:px-12"
    >
      <div className="my-auto grid items-start gap-5 pb-6 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-muted">
            <span aria-hidden="true" className="h-px w-7 bg-accent" />
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-3 font-heading text-[clamp(1.75rem,3.3vw,3.1875rem)] leading-[1.05] font-semibold tracking-tight"
          >
            Let’s{" "}
            <em className="font-serif font-normal tracking-normal text-accent">
              connect.
            </em>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Have a role or project in mind? Tell me what you’re working on and
            how I can help.
          </p>
          <div className="mt-2 lg:mt-6">
            {[
              {
                label: "email address",
                value: profile.email,
                href: "mailto:" + profile.email,
              },
              {
                label: "phone number",
                value: profile.phone,
                href: "tel:" + profile.phone.replace(/\s/g, ""),
              },
            ].map(({ label, value, href }) => (
              <div key={label} className="flex items-center gap-2">
                <a
                  href={href}
                  className="select-all text-sm font-medium hover:text-accent sm:text-base lg:text-xl"
                >
                  {value}
                </a>
                <button
                  type="button"
                  onClick={() => copyContact(value, label)}
                  aria-label={`Copy ${label}`}
                  title={`Copy ${label}`}
                  className="grid size-11 shrink-0 cursor-pointer items-center justify-items-start rounded-full transition-colors hover:text-accent"
                >
                  <span className="grid size-8.25 place-items-center rounded-full border border-current/25">
                    {copyStatus === `${label} copied!` ? (
                      <Check size={12.75} className="text-accent" />
                    ) : (
                      <Copy size={12.75} />
                    )}
                  </span>
                </button>
              </div>
            ))}
          </div>
          <span
            role="status"
            className="block text-xs text-muted first-letter:uppercase"
          >
            {copyStatus}
          </span>
        </div>
        <form
          method="post"
          onSubmit={submit}
          onInput={() => setStatus("idle")}
          className="grid min-w-0 gap-3 rounded-3xl border border-ink/15 bg-ink/2.5 p-4 sm:grid-cols-2 sm:gap-5 sm:p-8"
        >
          <input hidden name="website" autoComplete="off" tabIndex={-1} />
          <label className={label}>
            Your name (optional)
            <input
              className={field}
              name="name"
              readOnly={pending}
              autoComplete="name"
              placeholder="Jane Cooper"
              maxLength={80}
            />
          </label>
          <label className={label}>
            Your email (required)
            <input
              className={field}
              name="email"
              type="email"
              readOnly={pending}
              autoComplete="email"
              placeholder="jane@company.com"
              required
              maxLength={254}
            />
          </label>
          <label className={`${label} sm:col-span-2`}>
            Message (optional)
            <textarea
              className={`${field} resize-y`}
              name="message"
              readOnly={pending}
              rows={4}
              placeholder="Tell me about the role or project…"
              maxLength={1500}
            />
          </label>
          <p
            id="contact-note"
            role="status"
            className="text-xs leading-relaxed text-muted sm:col-span-2"
          >
            {status === "saved"
              ? "Thanks! Your message has been received."
              : status === "invalid"
                ? "Check your email address and try again."
                : status === "error"
                  ? "Couldn’t confirm delivery. Please try again or email me directly."
                  : "Your details will be stored so I can reply to you."}
          </p>
          <button
            type="submit"
            disabled={pending}
            aria-describedby="contact-note"
            className="inline-flex h-12 cursor-pointer items-center justify-center gap-3 justify-self-start rounded-full bg-accent px-6 font-mono text-xs uppercase tracking-[0.16em] text-paper transition-colors hover:bg-ink sm:col-span-2"
          >
            <Send size={16} aria-hidden="true" />{" "}
            {pending ? "Sending…" : "Send message"}
          </button>
        </form>
      </div>
      <footer className="grid grid-cols-[1fr_auto] items-center gap-x-3 border-t border-line py-4 font-mono text-[11px] text-muted sm:grid-cols-[1fr_auto_1fr] sm:text-xs">
        <span>
          © <span ref={year} /> {profile.name}
        </span>
        <span>Built with Next.js, TypeScript &amp; Supabase</span>
        <a
          href="#top"
          aria-label="Back to top"
          className="col-start-2 row-start-1 row-span-2 grid size-11 place-items-center justify-self-end rounded-full border border-ink/25 text-ink transition-colors hover:border-accent hover:text-accent sm:col-start-3 sm:row-span-1"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </a>
      </footer>
    </section>
  );
}

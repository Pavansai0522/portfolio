"use client";

import { useState } from "react";
import { site } from "@/content/site";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "mail" } | { kind: "error"; message: string };

/**
 * Sends through /api/contact when the server has an email provider configured.
 * If it doesn't (or the site is a static preview), it opens the visitor's
 * email app with the message filled in, so the form always works.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const openMail = (name: string, email: string, message: string) => {
    const body = `${message}\n\n${name}${email ? ` <${email}>` : ""}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Hello from ${name || "your site"}`)}&body=${encodeURIComponent(body)}`;
    setStatus({ kind: "mail" });
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!form.checkValidity()) { form.reportValidity(); return; }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, company: data.get("company") }),
      });
      if (res.ok) { setStatus({ kind: "sent" }); form.reset(); return; }
      if (res.status === 503 || res.status === 404 || res.status === 405) { openMail(name, email, message); return; }
      const json = await res.json().catch(() => ({}));
      setStatus({ kind: "error", message: json.error || "The message didn't go through. Try again, or email me directly." });
    } catch {
      openMail(name, email, message);
    }
  };

  const field = "mt-1.5 w-full rounded-sm border border-ink/40 bg-transparent px-3 py-2.5 font-serif text-base text-ink placeholder:text-ink-2/60 focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-benchmark";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5" aria-describedby="contact-status">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="display text-sm font-semibold">
          Your name
          <input name="name" required autoComplete="name" maxLength={120} className={field} />
        </label>
        <label className="display text-sm font-semibold">
          Email to reply to
          <input name="email" type="email" required autoComplete="email" maxLength={200} className={field} />
        </label>
      </div>
      <label className="display text-sm font-semibold">
        Message
        <textarea name="message" required minLength={10} maxLength={5000} rows={6} className={field} placeholder="A role, a project, or a road worth driving" />
      </label>
      {/* Honeypot for bots. Hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" disabled={status.kind === "sending"} className="display rounded-sm bg-ink px-6 py-3 font-semibold text-mylar transition-colors hover:bg-water disabled:opacity-60">
          {status.kind === "sending" ? "Sending message" : "Send message"}
        </button>
        <p id="contact-status" role="status" className="text-sm">
          {status.kind === "sent" && "Message sent. I'll reply to the email you gave."}
          {status.kind === "mail" && "Your email app should open with the message ready to send."}
          {status.kind === "error" && <span className="text-benchmark">{status.message}</span>}
        </p>
      </div>
    </form>
  );
}

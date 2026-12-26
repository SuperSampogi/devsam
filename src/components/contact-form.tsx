"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { site } from "@/data/site";

/**
 * Contact form that composes a pre-filled email (mailto:)
 * so it works with zero backend on Vercel.
 * PLACEHOLDER email lives in src/data/site.ts — swap it for
 * your real address and this form mails the right inbox.
 * (Later upgrade: Resend / Formspree for in-page sending.)
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("WordPress website build");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website inquiry — ${service}`);
    const body = encodeURIComponent(
      `Hi ${site.firstName},\n\nName: ${name}\nEmail: ${email}\nService needed: ${service}\n\n${message}\n`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  const inputClass =
    "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-ink/35 focus:border-accent focus:ring-2 focus:ring-accent/20";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-sm font-semibold">Your name</label>
          <input id="cf-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Juan Dela Cruz" className={inputClass} />
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-sm font-semibold">Your email</label>
          <input id="cf-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="cf-service" className="mb-1.5 block text-sm font-semibold">What do you need?</label>
        <select id="cf-service" value={service} onChange={(e) => setService(e.target.value)} className={inputClass}>
          <option>WordPress website build</option>
          <option>Content / page updates on my existing site</option>
          <option>Business information or page corrections</option>
          <option>Modern front-end page (Next.js / Tailwind)</option>
          <option>Something else</option>
        </select>
      </div>

      <div>
        <label htmlFor="cf-message" className="mb-1.5 block text-sm font-semibold">Tell me about your project</label>
        <textarea
          id="cf-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="e.g. We need a new services page and our latest promos posted on our WordPress site…"
          className={`${inputClass} resize-y`}
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:bg-ink"
      >
        <Send className="h-4 w-4" /> Send message
      </button>
      <p className="flex items-center gap-1.5 text-xs text-ink/50">
        <Mail className="h-3.5 w-3.5" />
        Opens your email app addressed to {site.email} — replace this placeholder in src/data/site.ts.
      </p>
    </form>
  );
}

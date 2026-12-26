"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Contact form → POST /api/contact → Resend API → Samuel's Gmail
 * (demetrio.ruther@gmail.com). Until RESEND_API_KEY is configured
 * in Vercel, the endpoint replies with a friendly fallback and the
 * visitor is offered a direct-email button instead.
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("WordPress website build");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot — must stay empty
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, service, message, company }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; message?: string } | null;

      if (res.ok && data?.ok) {
        setStatus("sent");
        return;
      }
      setErrorMsg(
        data?.message ||
          "Something went wrong. Please email me directly at demetrio.ruther@gmail.com."
      );
      setStatus("error");
    } catch {
      setErrorMsg("Could not send right now. Please email me directly at demetrio.ruther@gmail.com.");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-emerald-600/20 bg-emerald-50 px-6 py-8 text-center" role="status">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
        <h3 className="mt-3 text-lg font-bold text-emerald-900">Message sent — thank you!</h3>
        <p className="mx-auto mt-1.5 max-w-sm text-[15px] leading-relaxed text-emerald-900/70">
          Your message is on its way to my inbox at <strong>{site.email}</strong>. I&apos;ll reply to{" "}
          <strong>{email}</strong> with clear next steps.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setName("");
            setEmail("");
            setMessage("");
          }}
          className="mt-5 rounded-full border border-emerald-700/30 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-ink/35 focus:border-accent focus:ring-2 focus:ring-accent/20 disabled:opacity-60";

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate={false}>
      {/* Honeypot field — hidden from real visitors */}
      <input
        type="text"
        name="company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-sm font-semibold">Your name</label>
          <input id="cf-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Juan Dela Cruz" className={inputClass} disabled={status === "sending"} />
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-sm font-semibold">Your email</label>
          <input id="cf-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className={inputClass} disabled={status === "sending"} />
        </div>
      </div>

      <div>
        <label htmlFor="cf-service" className="mb-1.5 block text-sm font-semibold">What do you need?</label>
        <select id="cf-service" value={service} onChange={(e) => setService(e.target.value)} className={inputClass} disabled={status === "sending"}>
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
          disabled={status === "sending"}
        />
      </div>

      {status === "error" && (
        <div className="rounded-xl border border-red-600/20 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800" role="alert">
          {errorMsg}{" "}
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(`Website inquiry — ${service}`)}`}
            className="font-bold underline underline-offset-2 hover:text-red-950"
          >
            Email me directly instead
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:bg-ink disabled:cursor-wait disabled:opacity-80"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Send message
          </>
        )}
      </button>
      <p className="flex items-center gap-1.5 text-xs text-ink/50">
        <Mail className="h-3.5 w-3.5" />
        Sends straight to my inbox at {site.email} — I reply personally to every inquiry.
      </p>
    </form>
  );
}

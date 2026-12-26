import { site } from "@/data/site";

/**
 * Contact-form endpoint — delivers messages to Samuel's Gmail
 * via the Resend API (https://resend.com).
 *
 * Setup (one time, free):
 *  1. Create a Resend account using demetrio.ruther@gmail.com
 *     (required: Resend's test sender can only mail the account owner).
 *  2. Create an API key and add it in Vercel → Settings → Environment
 *     Variables as RESEND_API_KEY. Locally, put it in .env.local
 *     (see .env.example).
 *  3. Optional: RESEND_FROM="Samuel Demetrio <contact@yourdomain.com>"
 *     once a domain is verified in Resend.
 *
 * Until the key is configured this endpoint returns 503 with a
 * friendly "email me directly" message — the form shows a
 * direct-email button instead of failing silently.
 */

const ALLOWED_SERVICES = [
  "WordPress website build",
  "Content / page updates on my existing site",
  "Business information or page corrections",
  "Modern front-end page (Next.js / Tailwind)",
  "Something else",
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function clean(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see/fill this field. Pretend success.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return Response.json({ ok: true });
  }

  const name = clean(body.name, 80);
  const email = clean(body.email, 120);
  const serviceRaw = clean(body.service, 80);
  const message =
    typeof body.message === "string" ? body.message.trim().slice(0, 4000) : "";

  const service = (ALLOWED_SERVICES as readonly string[]).includes(serviceRaw)
    ? serviceRaw
    : "Something else";

  if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10) {
    return Response.json(
      { ok: false, message: "Please complete the form with a valid email and a short message." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        ok: false,
        code: "email_not_configured",
        message:
          "Email delivery is still being set up. Please email me directly at demetrio.ruther@gmail.com — I read every message.",
      },
      { status: 503 }
    );
  }

  const from = process.env.RESEND_FROM || "Samuel Demetrio Portfolio <onboarding@resend.dev>";

  const text = [
    `New portfolio inquiry from ${name} (${email})`,
    `Service needed: ${service}`,
    "",
    message,
    "",
    "— Sent from the contact form at samueldemetrio portfolio. Reply directly to this email to respond to the sender.",
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; color: #101318; max-width: 560px;">
      <h2 style="margin: 0 0 8px;">New portfolio inquiry</h2>
      <p style="margin: 4px 0;"><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
      <p style="margin: 4px 0;"><strong>Service needed:</strong> ${escapeHtml(service)}</p>
      <div style="margin-top: 16px; padding: 16px; background: #f6f6f2; border-radius: 12px; white-space: pre-wrap;">${escapeHtml(message)}</div>
      <p style="margin-top: 16px; color: #666;">Reply to this email to respond to ${escapeHtml(name)}.</p>
    </div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [site.email],
        reply_to: email,
        subject: `Portfolio inquiry — ${service} (from ${name})`,
        text,
        html,
      }),
    });

    if (!res.ok) {
      console.error(`Resend delivery failed with status ${res.status}`);
      return Response.json(
        { ok: false, message: "Something went wrong sending your message. Please email me directly at demetrio.ruther@gmail.com." },
        { status: 502 }
      );
    }
  } catch {
    return Response.json(
      { ok: false, message: "Could not reach the mail service. Please email me directly at demetrio.ruther@gmail.com." },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}

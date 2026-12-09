import { NextResponse } from "next/server";

/**
 * Contact endpoint. Sends mail through Resend's HTTP API using server-only
 * environment variables. Returns 503 when not configured so the form can
 * fall back to the visitor's email app.
 */
export const runtime = "nodejs";

const hits = new Map<string, { n: number; t: number }>();
const LIMIT = 5, WINDOW = 10 * 60 * 1000;

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) {
    return NextResponse.json({ error: "Email delivery isn't configured." }, { status: 503 });
  }

  // Best-effort rate limit per IP (per server instance).
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const h = hits.get(ip);
  if (h && now - h.t < WINDOW && h.n >= LIMIT) {
    return NextResponse.json({ error: "Too many messages from this connection. Try again in a few minutes." }, { status: 429 });
  }
  hits.set(ip, h && now - h.t < WINDOW ? { n: h.n + 1, t: h.t } : { n: 1, t: now });

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Send the form as JSON." }, { status: 400 }); }

  // Honeypot filled in: pretend success so bots learn nothing.
  if (typeof body.company === "string" && body.company.length > 0) return NextResponse.json({ ok: true });

  const name = String(body.name ?? "").trim().slice(0, 120);
  const email = String(body.email ?? "").trim().slice(0, 200);
  const message = String(body.message ?? "").trim().slice(0, 5000);
  if (!name) return NextResponse.json({ error: "Add your name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Check the email address." }, { status: 400 });
  if (message.length < 10) return NextResponse.json({ error: "Write a little more in the message." }, { status: 400 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `${message}\n\n— ${name} <${email}>`,
      html: `<p>${escape(message).replace(/\n/g, "<br>")}</p><p>— ${escape(name)} &lt;${escape(email)}&gt;</p>`,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "The message didn't go through. Try again, or email me directly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

/**
 * Emails a contact form message to LEADS_TO_EMAIL through Resend, so the inbox
 * address never reaches the browser. GET tells the form whether email is set up.
 *
 * Environment: RESEND_API_KEY, LEADS_TO_EMAIL, and optionally LEADS_FROM_EMAIL
 * (needs a domain verified in Resend).
 */
const MAX_BODY = 10_000;

const configured = () => Boolean(process.env.RESEND_API_KEY && process.env.LEADS_TO_EMAIL);

const reply = (status: number, error?: string) =>
  Response.json(error ? { ok: false, error } : { ok: true }, { status, headers: { "Cache-Control": "no-store" } });

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export function GET() {
  return Response.json({ email: configured() }, { headers: { "Cache-Control": "public, max-age=0, s-maxage=300" } });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== request.headers.get("host")) return reply(403, "forbidden");

  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, "too_large");

  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") throw new Error();
    body = parsed;
  } catch {
    return reply(400, "invalid");
  }

  // Hidden field that people never see; bots fill it in.
  if (text(body.website, 200)) return reply(200);

  const name = text(body.name, 100).replace(/\s+/g, " ");
  const email = text(body.email, 200);
  if (name.length < 2 || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) return reply(400, "invalid");
  if (!configured()) return reply(503, "unavailable");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEADS_FROM_EMAIL || "Cypel website <onboarding@resend.dev>",
        to: [process.env.LEADS_TO_EMAIL],
        reply_to: email,
        subject: `New lead: ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nTopic: ${text(body.topic, 100)}\n\n${text(body.message, 2000) || "(no details)"}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    return reply(200);
  } catch (error) {
    // Never log the lead itself.
    console.error("lead email failed:", error instanceof Error ? error.message : "unknown");
    return reply(502, "unavailable");
  }
}

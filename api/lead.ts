import { randomUUID } from "node:crypto";
import { put } from "@vercel/blob";

/**
 * Receives the contact form. Each lead is saved to the project's private Blob
 * store and emailed through Resend. Either one succeeding counts as received,
 * so a mail outage does not lose a lead.
 *
 * Environment: a connected private Blob store, RESEND_API_KEY, LEADS_TO_EMAIL,
 * and optionally LEADS_FROM_EMAIL (needs a domain verified in Resend).
 */
const MAX_BODY = 10_000;

const reply = (status: number, error?: string) =>
  Response.json(error ? { ok: false, error } : { ok: true }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

type Lead = { id: string; receivedAt: string; name: string; phone: string; message: string };

const save = async (lead: Lead) => {
  if (!process.env.BLOB_STORE_ID && !process.env.BLOB_READ_WRITE_TOKEN) throw new Error("Blob store not connected");
  await put(`leads/${lead.receivedAt.replace(/[:.]/g, "-")}-${lead.id}.json`, JSON.stringify(lead, null, 2), {
    access: "private",
    contentType: "application/json",
  });
};

const notify = async (lead: Lead) => {
  const { RESEND_API_KEY, LEADS_TO_EMAIL, LEADS_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !LEADS_TO_EMAIL) throw new Error("Email not configured");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: LEADS_FROM_EMAIL || "Cypel website <onboarding@resend.dev>",
      to: [LEADS_TO_EMAIL],
      subject: `New lead: ${lead.name.replace(/\s+/g, " ")}`,
      text: `Name: ${lead.name}\nPhone: ${lead.phone}\n\n${lead.message || "(no message)"}\n\nReceived: ${lead.receivedAt}`,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
};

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

  const name = text(body.name, 100);
  const phone = text(body.phone, 30);
  if (name.length < 2 || !/^[+\d\s().-]+$/.test(phone) || phone.replace(/\D/g, "").length < 7) {
    return reply(400, "invalid");
  }

  const lead: Lead = {
    id: randomUUID(),
    receivedAt: new Date().toISOString(),
    name,
    phone,
    message: text(body.message, 2000),
  };

  const results = await Promise.allSettled([save(lead), notify(lead)]);
  results.forEach((r, i) => {
    // Never log the lead itself.
    if (r.status === "rejected") console.error(`lead ${lead.id}: ${i ? "email" : "storage"} failed:`, r.reason?.message);
  });

  return results.some((r) => r.status === "fulfilled") ? reply(200) : reply(503, "unavailable");
}

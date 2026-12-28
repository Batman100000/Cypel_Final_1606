import { createHash } from "node:crypto";
import { getCache } from "@vercel/functions";
import { checkBotId } from "botid/server";

/**
 * Gate for the contact form. The browser gets the Web3Forms key only after these checks,
 * so the key is not in the site's public code. Web3Forms' free plan refuses calls from
 * servers, which is why the browser, and not this function, sends the message.
 * Turn on hCaptcha in the Web3Forms dashboard too: it stops anyone who kept an old key.
 */

const MAX_BODY = 8_000;
// [name, window in seconds, sends allowed]. The site-wide limits protect the 250 messages a month.
const PER_VISITOR = ["visitor", 600, 3] as const;
const SITE_HOUR = ["site-hour", 3_600, 15] as const;
const SITE_DAY = ["site-day", 86_400, 40] as const;

const LINK = /(?:https?:\/\/|www\.)\S+/gi;
const MARKUP = /<\s*\/?\s*[a-z][^>]*>|\[\/?(?:url|link|img)\b/i;

const reply = (status: number, body: object) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** Logs the reason only, never what the visitor wrote. */
const refuse = (status: number, reason: string) => {
  console.warn(`lead refused: ${reason}`);
  return reply(status, { error: reason });
};

const formKey = () => {
  const key = (process.env.CYPE || process.env.VITE_WEB3FORMS_KEY || "").trim();
  return /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(key) ? key : null;
};

const sameSite = (request: Request) => {
  try {
    return new URL(request.headers.get("origin") ?? "").host === request.headers.get("host");
  } catch {
    return false;
  }
};

const contentProblem = (body: Record<string, unknown>) => {
  const text = (key: string) => (typeof body[key] === "string" ? (body[key] as string).trim() : "");
  const [name, email, topic, message] = ["name", "email", "topic", "message"].map(text);
  if (text("website")) return "trap";
  if (name.length < 2 || name.length > 100 || email.length > 200 || topic.length > 100 || message.length > 1000) return "invalid";
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) return "invalid";
  if (/[\r\n]/.test(name + email + topic)) return "invalid";
  if (name.match(LINK) || MARKUP.test(name + message) || (message.match(LINK) ?? []).length > 1) return "links";
  return null;
};

type Limit = readonly [name: string, seconds: number, allowed: number];

/** Counts one send in each window. False when any window is already full. */
const countSend = async (visitor: string) => {
  const cache = getCache({ namespace: "lead" });
  const now = Date.now();
  const windows = ([PER_VISITOR, SITE_HOUR, SITE_DAY] as Limit[]).map(([name, seconds, allowed]) => ({
    key: name === "visitor" ? `${name}:${visitor}` : name, seconds, allowed,
  }));
  const seen = await Promise.all(windows.map(async ({ key, seconds }) => {
    const times = await cache.get(key);
    return Array.isArray(times) ? (times as number[]).filter((t) => now - t < seconds * 1000) : [];
  }));
  if (windows.some(({ allowed }, i) => seen[i].length >= allowed)) return false;
  await Promise.all(windows.map(({ key, seconds }, i) => cache.set(key, [...seen[i], now], { ttl: seconds })));
  return true;
};

// One at a time, so a burst of simultaneous requests cannot all read the same old count.
let queue: Promise<unknown> = Promise.resolve();
const withinLimits = (visitor: string) => {
  const result = queue.then(() => countSend(visitor));
  queue = result.catch(() => undefined);
  return result;
};

export async function POST(request: Request) {
  if (!sameSite(request)) return refuse(403, "origin");
  if (!request.headers.get("content-type")?.startsWith("application/json")) return refuse(415, "type");

  const raw = await request.text();
  if (raw.length > MAX_BODY) return refuse(413, "size");
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
  } catch {
    return refuse(400, "invalid");
  }

  try {
    // If a check cannot run, refuse: the form then offers WhatsApp and LinkedIn.
    const { isBot } = await checkBotId({ advancedOptions: { checkLevel: "basic" } });
    if (isBot) return refuse(403, "bot");

    const problem = contentProblem(body);
    if (problem) return refuse(422, problem);

    const ip = request.headers.get("x-real-ip") ?? "unknown";
    const visitor = createHash("sha256").update(`cypel-lead:${ip}`).digest("hex").slice(0, 32);
    if (!(await withinLimits(visitor))) return refuse(429, "limit");
  } catch (error) {
    console.error("lead check failed", error instanceof Error ? error.message : "");
    return reply(503, { error: "unavailable" });
  }

  const key = formKey();
  return key ? reply(200, { key }) : refuse(503, "no-key");
}

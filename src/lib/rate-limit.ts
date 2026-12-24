const KEY = "cypel-sends";
const LIMIT = 5;
const WINDOW_MS = 60_000;

let sends: number[] = [];

/** Counts a send and returns true, or returns false after 5 in the last minute, when a captcha is needed. Survives a page reload. */
export const allowSend = (now = Date.now()) => {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (Array.isArray(saved)) sends = saved;
  } catch {
    // Storage can be blocked; the count then lasts for this visit only.
  }
  sends = sends.filter((t) => t <= now && now - t < WINDOW_MS);
  if (sends.length >= LIMIT) return false;
  sends.push(now);
  try {
    localStorage.setItem(KEY, JSON.stringify(sends));
  } catch {
    // As above.
  }
  return true;
};

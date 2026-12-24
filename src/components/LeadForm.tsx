import { FormEvent, useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { WHATSAPP_URL } from "@/lib/site";

const TOPICS = ["vCISO & risk", "Compliance & certifications", "Privacy & DPO", "Security awareness", "AI or cloud security", "Something else"];

type Status = "idle" | "opened" | "sending" | "sent" | "failed";
type Errors = { name?: string; email?: string };

const inlineLink = "font-semibold text-primary underline underline-offset-4";

/** direct: posts to /api/lead. Otherwise opens WhatsApp with a ready message. */
const LeadForm = ({ direct }: { direct: boolean }) => {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [chatUrl, setChatUrl] = useState(WHATSAPP_URL);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const next: Errors = {};
    if (value("name").length < 2) next.name = "Enter your name.";
    if (direct && !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(value("email"))) {
      next.email = "Enter an email address, like name@company.com.";
    }
    setErrors(next);
    const invalid = next.name ? "name" : next.email ? "email" : null;
    if (invalid) {
      form.querySelector<HTMLInputElement>(`[name=${invalid}]`)?.focus();
      return;
    }

    if (!direct) {
      const lines = ["Hi Cypel, I came from your website.", `Name: ${value("name")}`, `Topic: ${value("topic")}`];
      if (value("message")) lines.push("", value("message"));
      const url = `${WHATSAPP_URL}?text=${encodeURIComponent(lines.join("\n"))}`;
      setChatUrl(url);
      setStatus("opened");
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(15000),
      });
      const result = await res.json();
      if (!res.ok || !result.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact form" className="min-w-0 rounded-3xl bg-secondary p-5 sm:p-10">
      <div className="space-y-5">
        <div>
          <label htmlFor="lead-name" className="field-label">Name</label>
          <input id="lead-name" name="name" dir="auto" autoComplete="name" required maxLength={100} className="field"
            aria-invalid={!!errors.name} aria-describedby={errors.name ? "lead-name-error" : undefined} />
          {errors.name && <p id="lead-name-error" className="field-error">{errors.name}</p>}
        </div>
        {direct && (
          <div>
            <label htmlFor="lead-email" className="field-label">Your email</label>
            <input id="lead-email" name="email" type="email" inputMode="email" autoComplete="email" required maxLength={200} className="field"
              aria-invalid={!!errors.email} aria-describedby={errors.email ? "lead-email-error" : undefined} />
            {errors.email && <p id="lead-email-error" className="field-error">{errors.email}</p>}
          </div>
        )}
        <div>
          <label htmlFor="lead-topic" className="field-label">What do you need?</label>
          <select id="lead-topic" name="topic" className="field">
            {TOPICS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="lead-message" className="field-label">Details <span className="font-normal text-muted-foreground">(optional)</span></label>
          <textarea id="lead-message" name="message" dir="auto" rows={3} maxLength={1000} className="field resize-y" />
        </div>
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </div>

      <button type="submit" aria-disabled={status === "sending"} className="btn btn-primary mt-6 w-full !px-4 aria-disabled:opacity-70">
        {direct ? <Send aria-hidden="true" className="h-5 w-5" /> : <MessageCircle aria-hidden="true" className="h-5 w-5" />}
        {!direct ? "Continue on WhatsApp" : status === "sending" ? "Sending…" : "Send"}
      </button>

      <div role="status" className="text-lg [&>p]:mt-4">
        {status === "opened" && (
          <p>
            Your message is ready in WhatsApp. Press send there to reach us. Didn't open?{" "}
            <a href={chatUrl} target="_blank" rel="noopener noreferrer" className={inlineLink}>Open WhatsApp</a>
          </p>
        )}
        {status === "sent" && <p className="font-semibold">Thanks, your message was sent. We'll get back to you soon.</p>}
        {status === "failed" && <p>Your message wasn't sent. Your details are still here, so try again in a minute.</p>}
      </div>

      <p className="mt-4 text-base leading-relaxed text-muted-foreground">
        Sharing your details is voluntary. We use them only to reply to you, and this site doesn't store them.
        See the <Link to="/privacy" className={inlineLink}>Privacy Note</Link>.
      </p>
    </form>
  );
};

export default LeadForm;

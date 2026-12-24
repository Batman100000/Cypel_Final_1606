import { FormEvent, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { WHATSAPP_URL } from "@/lib/site";

type Errors = { name?: string; phone?: string };
type Status = "idle" | "sending" | "sent" | "failed";

const LeadForm = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [fallback, setFallback] = useState(WHATSAPP_URL);
  const thanks = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "sent") thanks.current?.focus();
  }, [status]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const next: Errors = {};
    if (data.name.trim().length < 2) next.name = "Enter your name.";
    if (!/^[+\d\s().-]+$/.test(data.phone.trim()) || data.phone.replace(/\D/g, "").length < 7) {
      next.phone = "Enter a phone number with at least 7 digits.";
    }
    setErrors(next);
    const firstInvalid = next.name ? "name" : next.phone ? "phone" : null;
    if (firstInvalid) {
      form.querySelector<HTMLInputElement>(`[name=${firstInvalid}]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      });
      const result = await res.json();
      if (!res.ok || !result.ok) throw new Error();
      setStatus("sent");
    } catch {
      setFallback(`${WHATSAPP_URL}?text=${encodeURIComponent(`Hi, this is ${data.name.trim()}. ${data.message.trim()}`.trim())}`);
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-3xl bg-secondary p-6 sm:p-10">
        <h3 ref={thanks} tabIndex={-1} className="font-display text-3xl font-bold tracking-tight !outline-none">Thanks, we got it</h3>
        <p className="mt-3 text-lg text-muted-foreground">We'll call you back at the number you left.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact form" className="rounded-3xl bg-secondary p-5 sm:p-10">
      <div className="space-y-5">
        <div>
          <label htmlFor="lead-name" className="field-label">Name</label>
          <input id="lead-name" name="name" dir="auto" autoComplete="name" required maxLength={100} className="field"
            aria-invalid={!!errors.name} aria-describedby={errors.name ? "lead-name-error" : undefined} />
          {errors.name && <p id="lead-name-error" className="field-error">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="lead-phone" className="field-label">Phone</label>
          <input id="lead-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={30} className="field"
            aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "lead-phone-error" : undefined} />
          {errors.phone && <p id="lead-phone-error" className="field-error">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="lead-message" className="field-label">How can we help? <span className="font-normal text-muted-foreground">(optional)</span></label>
          <textarea id="lead-message" name="message" dir="auto" rows={4} maxLength={2000} className="field resize-y" />
        </div>
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </div>

      <p className="mt-5 text-base leading-relaxed text-muted-foreground">
        Sharing your details is voluntary. We use them only to get back to you, and they pass through our hosting
        and email providers. See the <Link to="/privacy" className="font-semibold text-primary underline underline-offset-4">Privacy Note</Link>.
      </p>

      <button type="submit" aria-disabled={status === "sending"} className="btn btn-primary mt-6 w-full aria-disabled:opacity-70">
        {status === "sending" ? "Sending…" : "Send"}
      </button>

      <div role="alert">
        {status === "failed" && (
          <p className="mt-4 text-lg">
            Your message wasn't sent. Try again, or{" "}
            <a href={fallback} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">
              send it on WhatsApp
            </a>.
          </p>
        )}
      </div>
    </form>
  );
};

export default LeadForm;

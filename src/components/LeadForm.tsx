import { FormEvent, lazy, Suspense, useEffect, useRef, useState } from "react";
import { initBotId } from "botid/client/core";
import { Send } from "lucide-react";
import { Link } from "react-router-dom";
import { LINKEDIN_URL, WHATSAPP_URL } from "@/lib/site";

const Captcha = lazy(() => import("./Captcha"));

const TOPICS = ["vCISO & risk", "Penetration testing & secure code", "Compliance & certifications", "Privacy & DPO", "Security awareness", "AI or cloud security", "Something else"];

type Status = "idle" | "sending" | "captcha" | "sent" | "failed" | "links" | "limit";
type Errors = { name?: string; email?: string };

const OPT_OUT = 'You can opt out at any time: reply "opt out" to any email from us and we will stop contacting you and delete your details.';

const inlineLink = "font-semibold text-primary underline underline-offset-4";

let botCheckOn = false;

const LeadForm = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);
  /** The checked message and the key to send it with, held while the visitor completes the captcha. */
  const ready = useRef<Record<string, string> | null>(null);

  useEffect(() => {
    if (botCheckOn) return;
    botCheckOn = true;
    initBotId({ protect: [{ path: "/api/lead", method: "POST", advancedOptions: { checkLevel: "basic" } }] });
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending" || status === "captcha") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const next: Errors = {};
    if (value("name").length < 2) next.name = "Enter your name.";
    if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(value("email"))) {
      next.email = "Enter an email address, like name@company.com.";
    }
    setErrors(next);
    const invalid = next.name ? "name" : next.email ? "email" : null;
    if (invalid) {
      form.querySelector<HTMLInputElement>(`[name=${invalid}]`)?.focus();
      return;
    }

    const lead = { name: value("name"), email: value("email"), topic: value("topic"), message: value("message") };
    setStatus("sending");
    try {
      // "website" is a hidden field that people never see; bots fill it in.
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, website: value("website") }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await res.json();
      if (res.ok && result.key) {
        ready.current = { ...lead, access_key: result.key };
        setStatus("captcha");
      } else {
        setStatus(result.error === "links" || result.error === "limit" ? result.error : "failed");
      }
    } catch {
      setStatus("failed");
    }
  };

  const send = async (token: string) => {
    const lead = ready.current;
    ready.current = null;
    if (!lead) return;
    setStatus("sending");
    try {
      // JSON, not FormData: for FormData Web3Forms answers with an HTML page.
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...lead,
          message: lead.message || "(no details)",
          subject: `New lead: ${lead.name}`,
          from_name: "Cypel website",
          disclaimer: OPT_OUT,
          "h-captcha-response": token,
        }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error();
      formRef.current?.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-label="Contact form" className="min-w-0 rounded-3xl bg-secondary p-5 sm:p-7">
      <div className="grid gap-3.5 lg:grid-cols-2">
        <div>
          <label htmlFor="lead-name" className="field-label">Name</label>
          <input id="lead-name" name="name" dir="auto" autoComplete="name" required maxLength={100} className="field"
            aria-invalid={!!errors.name} aria-describedby={errors.name ? "lead-name-error" : undefined} />
          {errors.name && <p id="lead-name-error" className="field-error">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="lead-email" className="field-label">Your email</label>
          <input id="lead-email" name="email" type="email" inputMode="email" autoComplete="email" required maxLength={200} className="field"
            aria-invalid={!!errors.email} aria-describedby={errors.email ? "lead-email-error" : undefined} />
          {errors.email && <p id="lead-email-error" className="field-error">{errors.email}</p>}
        </div>
        <div className="lg:col-span-2">
          <label htmlFor="lead-topic" className="field-label">Which service are you interested in?</label>
          <select id="lead-topic" name="topic" className="field">
            {TOPICS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="lg:col-span-2">
          <label htmlFor="lead-message" className="field-label">Details <span className="font-normal text-muted-foreground">(optional)</span></label>
          <textarea id="lead-message" name="message" dir="auto" rows={2} maxLength={1000} className="field resize-y" />
        </div>
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </div>

      <button type="submit" aria-disabled={status === "sending" || status === "captcha"} className="btn btn-primary mt-4 !min-h-12 w-full !px-4 aria-disabled:opacity-70">
        <Send aria-hidden="true" className="h-5 w-5" />
        {status === "sending" ? "Sending…" : "Send"}
      </button>

      <div role="status" className="text-base [&>p]:mt-3">
        {status === "sent" && <p className="font-semibold">Thanks, your message was sent. We'll get back to you soon.</p>}
        {status === "captcha" && <p className="font-semibold">Last step: confirm you're human and your message is sent.</p>}
        {status === "links" && <p>Please keep links to one at most, with no HTML, then send again.</p>}
        {(status === "failed" || status === "limit") && (
          <p>
            {status === "limit" ? "Too many messages were sent just now." : "Your message wasn't sent."} Please reach us on{" "}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={inlineLink}>WhatsApp</a> or{" "}
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={inlineLink}>LinkedIn</a>.
            Your details are still here if you want to try again.
          </p>
        )}
      </div>
      {status === "captcha" && (
        <div className="mt-4 min-h-[5rem]">
          <Suspense fallback={null}>
            <Captcha onVerify={send} onError={() => setStatus("failed")} />
          </Suspense>
        </div>
      )}

      <p className="mt-3 text-sm leading-normal text-muted-foreground">
        Sharing your details is voluntary. We use them only to reply to you.
        See the <Link to="/privacy" className={inlineLink}>Privacy Note</Link>.
      </p>
      <p className="mt-1.5 text-sm leading-normal text-muted-foreground">{OPT_OUT}</p>
    </form>
  );
};

export default LeadForm;

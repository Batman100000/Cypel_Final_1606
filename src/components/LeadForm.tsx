import { FormEvent, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { WHATSAPP_URL } from "@/lib/site";

const TOPICS = ["vCISO & risk", "Compliance & certifications", "Privacy & DPO", "Security awareness", "AI or cloud security", "Something else"];

/** Opens WhatsApp with a ready message. Nothing is sent to or stored by the site. */
const LeadForm = () => {
  const [nameError, setNameError] = useState(false);
  const [chatUrl, setChatUrl] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const invalid = value("name").length < 2;
    setNameError(invalid);
    if (invalid) {
      form.querySelector<HTMLInputElement>("[name=name]")?.focus();
      return;
    }

    const lines = ["Hi Cypel, I came from your website.", `Name: ${value("name")}`, `Topic: ${value("topic")}`];
    if (value("message")) lines.push("", value("message"));
    const url = `${WHATSAPP_URL}?text=${encodeURIComponent(lines.join("\n"))}`;
    setChatUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact on WhatsApp" className="min-w-0 rounded-3xl bg-secondary p-5 sm:p-10">
      <div className="space-y-5">
        <div>
          <label htmlFor="lead-name" className="field-label">Name</label>
          <input id="lead-name" name="name" dir="auto" autoComplete="name" required maxLength={100} className="field"
            aria-invalid={nameError} aria-describedby={nameError ? "lead-name-error" : undefined} />
          {nameError && <p id="lead-name-error" className="field-error">Enter your name.</p>}
        </div>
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
      </div>

      <button type="submit" className="btn btn-primary mt-6 w-full !px-4">
        <MessageCircle aria-hidden="true" className="h-5 w-5" />
        Continue on WhatsApp
      </button>

      <div role="status">
        {chatUrl && (
          <p className="mt-4 text-lg">
            Your message is ready in WhatsApp. Press send there to reach us. Didn't open?{" "}
            <a href={chatUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">Open WhatsApp</a>
          </p>
        )}
      </div>

      <p className="mt-4 text-base leading-relaxed text-muted-foreground">
        Sharing your details is voluntary. We use them only to reply to you, and this site doesn't store them.
        See the <Link to="/privacy" className="font-semibold text-primary underline underline-offset-4">Privacy Note</Link>.
      </p>
    </form>
  );
};

export default LeadForm;

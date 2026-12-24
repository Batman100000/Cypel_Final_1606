export const WHATSAPP_URL = "https://wa.me/972528373362";
export const LINKEDIN_URL = "https://www.linkedin.com/in/asaf-apelbaum-cybersecurityai/";

/**
 * Saved as CYPE in Vercel (see vite.config.ts), never in this repository. The browser still
 * receives it: it can only send messages to our inbox and does not reveal the address.
 */
export const WEB3FORMS_KEY: string | undefined = import.meta.env.VITE_WEB3FORMS_KEY;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Results", href: "#results" },
  { label: "Contact", href: "#contact" },
];

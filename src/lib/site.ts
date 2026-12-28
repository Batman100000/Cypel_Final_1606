export const WHATSAPP_URL = "https://wa.me/972528373362";
export const LINKEDIN_URL = "https://www.linkedin.com/in/asaf-apelbaum-cybersecurityai/";

/** Whether the site was built with a form key. The key itself never reaches this code: see api/lead.ts. */
export const CONTACT_FORM = import.meta.env.VITE_CONTACT_FORM === "on";

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Results", href: "#results" },
  { label: "Contact", href: "#contact" },
];

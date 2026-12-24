import { Linkedin, MessageCircle } from "lucide-react";
import LeadForm from "./LeadForm";
import { LINKEDIN_URL, WEB3FORMS_KEY, WHATSAPP_URL } from "@/lib/site";

/** page: the section is the whole /contact page, so its heading is the h1. */
const Contact = ({ page = false }: { page?: boolean }) => {
  const Heading = page ? "h1" : "h2";

  return (
    <section id="contact" className={page ? "py-8 md:py-20" : "py-20 md:py-32"}>
      <div className="shell grid gap-12 md:grid-cols-2 md:gap-16">
        <div className="min-w-0">
          <Heading className="max-w-[12ch] font-display text-[clamp(2.5rem,1.4rem+3.8vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.035em]">
            Let's secure your business
          </Heading>
          <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-muted-foreground md:text-xl">
            Ready to strengthen your security posture? Message us on WhatsApp or LinkedIn{WEB3FORMS_KEY && ", or send the form"} and we'll get back to you.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row md:flex-col md:items-start lg:flex-row">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
              <MessageCircle aria-hidden="true" className="h-5 w-5" />
              Chat on WhatsApp
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
              <Linkedin aria-hidden="true" className="h-5 w-5" />
              Connect on LinkedIn
            </a>
          </div>
        </div>
        {WEB3FORMS_KEY && <LeadForm />}
      </div>
    </section>
  );
};

export default Contact;

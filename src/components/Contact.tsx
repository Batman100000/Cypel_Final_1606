import { Linkedin, MessageCircle } from "lucide-react";
import LeadForm from "./LeadForm";
import { LINKEDIN_URL, WEB3FORMS_KEY, WHATSAPP_URL } from "@/lib/site";

/** page: the section is the whole /contact page, so its heading is the h1. */
const Contact = ({ page = false }: { page?: boolean }) => {
  const Heading = page ? "h1" : "h2";

  return (
    <section id="contact" className={page ? "py-6 md:py-10" : "py-12 md:py-14"}>
      <div className="shell grid gap-7 md:grid-cols-2 md:gap-12">
        <div className="min-w-0">
          <Heading className="md:max-w-[12ch] font-display text-[clamp(1.875rem,1.3rem+2.2vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.035em]">
            Let's secure your business
          </Heading>
          <p className="mt-3 max-w-[34rem] text-lg leading-normal text-muted-foreground md:mt-4">
            Ready to strengthen your security posture? Message us on WhatsApp or LinkedIn{WEB3FORMS_KEY && ", or send the form"} and we'll get back to you.
          </p>
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row md:flex-col md:items-start lg:flex-row">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-quiet !min-h-11 !px-5 !text-base">
              <MessageCircle aria-hidden="true" className="h-5 w-5" />
              Chat on WhatsApp
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn btn-quiet !min-h-11 !px-5 !text-base">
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

import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import mark from "@/assets/cypel-mark.webp";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";

/** Short link to share with prospects: cypel-security.vercel.app/contact */
const ContactPage = () => (
  <>
    <Helmet>
      <title>Contact Cypel</title>
      <meta name="description" content="Contact Cypel on WhatsApp, LinkedIn or by email form." />
      <link rel="canonical" href="https://cypel-security.vercel.app/contact" />
    </Helmet>
    <header className="border-b border-border">
      <div className="shell flex h-16 items-center justify-between md:h-[4.5rem]">
        <Link to="/" aria-label="Cypel homepage" className="flex min-h-11 items-center gap-2.5">
          <img src={mark} alt="" width={125} height={144} className="emblem h-9 w-auto md:h-10" />
          <span className="font-display text-xl font-bold tracking-tight ">Cypel</span>
        </Link>
        <ThemeToggle />
      </div>
    </header>
    <main className="flex-1">
      <Contact page />
    </main>
    <Footer />
  </>
);

export default ContactPage;

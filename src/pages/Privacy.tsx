import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import LegalPage from "@/components/LegalPage";

const Privacy = () => (
  <>
    <Helmet>
      <title>Privacy Note — Cypel</title>
      <meta name="description" content="Privacy policy and data practices for Cypel." />
      <link rel="canonical" href="https://cypel-security.vercel.app/privacy" />
    </Helmet>
    <LegalPage title="Privacy Note">
      <p>
        Cypel respects your privacy. This website is operated by Cypel, which is responsible for
        the personal data described here.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>When you use the contact form:</strong> your name, email address, topic and message are delivered to our inbox by the form service Web3Forms, which also keeps a copy.</li>
        <li><strong>When you contact us</strong> on WhatsApp, LinkedIn or by phone: the details you choose to send. Those services also process your data under their own policies.</li>
        <li><strong>When you browse:</strong> our hosting provider, Vercel, processes technical data such as your IP address and browser type to deliver and secure the site.</li>
        <li><strong>On your device:</strong> your color theme choice, stored in your browser. It is not sent to us.</li>
      </ul>
      <p>We do not use advertising or analytics cookies, and we do not sell personal data.</p>

      <h2>How we use it</h2>
      <p>
        We use the details you send only to answer your inquiry and provide the services you ask for. You have no legal
        duty to give them, but without contact details we cannot reply. We keep them in our own mailbox only as long as needed
        for your inquiry and any work that follows, or as the law requires.
      </p>

      <h2>Who else handles it</h2>
      <p>
        Messages sent from the form go from your browser to the form service Web3Forms, which also receives technical
        data such as your IP address, and arrive in our mailbox provider. Web3Forms keeps a copy of each message for up to three years, unless we
        delete it sooner. To block spam, Vercel checks
        technical signals from your browser when you send the form, and we count messages per visitor using a scrambled form of your
        IP address that is deleted within a day. The security service hCaptcha then confirms that you are not a bot and processes
        technical data about your device. These providers may process data outside Israel, including in the
        United States. We share your details with no one else unless the law requires it.
      </p>

      <h2>Your rights</h2>
      <p>
        You may ask to see, correct or delete the information we hold about you. Use
        our <Link to="/contact">contact form</Link>.
      </p>
      <p>
        <strong>Opt out at any time:</strong> reply "opt out" to any email from us, or use the contact form. We will stop
        contacting you and delete your details, including the copy at Web3Forms, unless the law requires us to keep them.
      </p>
      <p className="legal-date">Last updated: December 28, 2026</p>
    </LegalPage>
  </>
);

export default Privacy;

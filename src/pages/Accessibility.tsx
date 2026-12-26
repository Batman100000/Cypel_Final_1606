import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import LegalPage from "@/components/LegalPage";
import { WHATSAPP_URL } from "@/lib/site";

const Accessibility = () => (
  <>
    <Helmet>
      <title>Accessibility Statement — Cypel</title>
      <meta name="description" content="Accessibility statement for the Cypel website: what we did, the standards we follow and how to contact us." />
      <link rel="canonical" href="https://cypel-security.vercel.app/accessibility" />
    </Helmet>
    <LegalPage title="Accessibility Statement">
      <p>
        Cypel works to make this website accessible to everyone, including people with disabilities, in line with
        Israel's Equal Rights for Persons with Disabilities Law, 5758-1998, and its accessibility regulations.
      </p>
      <p>
        We make every effort to meet Israeli Standard 5568 at level AA, which is based on the W3C's WCAG guidelines.
      </p>

      <h2>What we made accessible</h2>
      <ul>
        <li>Full keyboard navigation, with a clear focus indicator and a link that skips straight to the content.</li>
        <li>Semantic headings and text alternatives for screen readers.</li>
        <li>Suitable color contrast in the light, dark purple and dark blue themes, with a menu to switch between them.</li>
        <li>A layout that adapts to mobile phones and to larger text in the browser.</li>
        <li>No animations when your device is set to reduce motion.</li>
      </ul>

      <h2>Known limitations</h2>
      <p>
        Some parts of the site may not be fully accessible yet. Links to external services, such as WhatsApp and
        LinkedIn, lead to sites we don't control, and their operators are responsible for their accessibility.
      </p>

      <h2>Found a problem?</h2>
      <p>
        Tell us which page it was on, what you were trying to do, and which browser or assistive technology you used.
        We will look into it as soon as we can.
      </p>
      <ul>
        <li><Link to="/contact">Contact form</Link></li>
        <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></li>
      </ul>
      <p className="legal-date">Last updated: December 24, 2026</p>
    </LegalPage>
  </>
);

export default Accessibility;

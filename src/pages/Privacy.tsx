import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const Privacy = () => (
  <>
    <Helmet>
      <title>Privacy Note — Cypel</title>
      <meta name="description" content="Privacy policy and data practices for Cypel." />
      <link rel="canonical" href="https://cypel.io/privacy" />
      <meta property="og:title" content="Privacy Note — Cypel" />
      <meta property="og:description" content="Privacy policy and data practices for Cypel." />
      <meta property="og:url" content="https://cypel.io/privacy" />
      <meta property="og:type" content="website" />
    </Helmet>
    <main className="min-h-dvh mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 md:py-20">
      <Link to="/" className="nav-link !px-0 text-primary">Back to homepage</Link>
      <h1 className="section-title mt-6 mb-8">
        Privacy Note
      </h1>
    <div className="space-y-5 text-lg leading-relaxed">
      <p>
        Cypel respects your privacy. This website does not collect, store, or sell
        personal data beyond what you voluntarily send us through the contact channels on the homepage.
      </p>
      <p>
        Information you provide (such as your name and message) is used solely to respond to your inquiry and
        is not shared with third parties. We do not use tracking cookies or analytics that identify
        you personally.
      </p>
      <p>
        You may request access, correction, or deletion of any information you have submitted by
        contacting us via the channels listed on the homepage.
      </p>
      <p className="text-muted-foreground text-sm">Last updated: {new Date().getFullYear()}</p>
    </div>
  </main>
  </>
);

export default Privacy;

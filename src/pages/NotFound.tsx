import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import mark from "@/assets/cypel-mark.webp";

const NotFound = () => (
  <main className="shell flex min-h-dvh flex-col items-start justify-center py-16">
    <Helmet>
      <title>Page not found — Cypel</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <img src={mark} alt="" width={125} height={144} className="h-20 w-auto" />
    <h1 className="section-title mt-8">This page doesn't exist</h1>
    <p className="mt-4 text-lg text-muted-foreground">The link may be old or mistyped.</p>
    <Link to="/" className="btn btn-primary mt-8">Go to the homepage</Link>
  </main>
);

export default NotFound;

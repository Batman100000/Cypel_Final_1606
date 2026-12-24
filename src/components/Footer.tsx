import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border pb-[env(safe-area-inset-bottom)]">
    <div className="shell flex flex-col gap-2 py-6 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} Cypel. All rights reserved.</p>
      <nav aria-label="Legal" className="flex gap-6">
        <Link to="/privacy" className="nav-link !px-0">Privacy Note</Link>
        <Link to="/accessibility" lang="he" className="nav-link !px-0">הצהרת נגישות</Link>
      </nav>
    </div>
  </footer>
);

export default Footer;

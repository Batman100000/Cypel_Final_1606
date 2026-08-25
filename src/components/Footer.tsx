import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-slate-700/40 py-6 sm:py-8 mt-8 sm:mt-12 bg-gradient-to-b from-slate-900 to-slate-950">
    <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 text-xs sm:text-sm text-slate-400">
      <p className="text-center md:text-left">© {new Date().getFullYear()} Cypel. All rights reserved.</p>
      <nav className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center">
        <Link to="/privacy" className="hover:text-cyan-400 transition-colors whitespace-nowrap">Privacy Note</Link>
        <Link to="/accessibility" className="hover:text-cyan-400 transition-colors whitespace-nowrap">הצהרת נגישות</Link>
      </nav>
    </div>
  </footer>
);

export default Footer;

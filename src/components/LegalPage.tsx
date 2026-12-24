import { ReactNode } from "react";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

interface LegalPageProps {
  title: string;
  children: ReactNode;
}

const LegalPage = ({ title, children }: LegalPageProps) => (
  <main className="mx-auto min-h-dvh w-full max-w-3xl px-5 py-6 sm:px-8 md:py-12">
    <div className="flex items-center justify-between">
      <Link to="/" className="nav-link !px-0 text-primary">Back to homepage</Link>
      <ThemeToggle />
    </div>
    <h1 className="section-title mb-8 mt-6 md:mt-10">{title}</h1>
    <div className="legal">{children}</div>
  </main>
);

export default LegalPage;

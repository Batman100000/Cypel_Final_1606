import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

/** The initial theme is set by the inline script in index.html, before first paint. */
const ThemeToggle = ({ className }: { className?: string }) => {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  const toggle = () => {
    const next = !dark;
    setDark(next);
    window.__setTheme(next);
    try {
      localStorage.setItem("cypel-theme", next ? "dark" : "light");
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
  };

  const label = dark ? "Light theme" : "Dark theme";
  const Icon = dark ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-secondary hover:text-primary", className)}
    >
      <Icon aria-hidden="true" className="h-[1.35rem] w-[1.35rem]" />
    </button>
  );
};

export default ThemeToggle;

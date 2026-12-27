import { useEffect, useRef, useState } from "react";
import { Check, Palette } from "lucide-react";
import { cn } from "@/lib/utils";

const THEMES: { id: Theme; label: string; swatch: string }[] = [
  { id: "blue", label: "Dark blue", swatch: "linear-gradient(135deg, #071222 50%, #74b6fb 50%)" },
  { id: "dark", label: "Dark purple", swatch: "linear-gradient(135deg, #13071d 50%, #d58efb 50%)" },
  { id: "light", label: "Light", swatch: "linear-gradient(135deg, #fcfbfe 50%, #7a16b6 50%)" },
];

const currentTheme = (): Theme => {
  const { classList } = document.documentElement;
  return classList.contains("blue") ? "blue" : classList.contains("dark") ? "dark" : "light";
};

/** Colour theme picker. The initial theme is set by public/theme.js, before first paint. */
const ThemeToggle = ({ className, menuClassName }: { className?: string; menuClassName?: string }) => {
  const [theme, setTheme] = useState(currentTheme);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (next: Theme) => {
    setTheme(next);
    setOpen(false);
    button.current?.focus();
    window.__setTheme(next);
    try {
      localStorage.setItem("cypel-theme", next);
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
  };

  return (
    <div
      ref={root}
      className={cn("relative shrink-0", className)}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Color theme"
        title="Color theme"
        aria-expanded={open}
        className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-secondary hover:text-primary"
      >
        <Palette aria-hidden="true" className="h-[1.35rem] w-[1.35rem]" />
      </button>
      {open && (
        <div
          role="group"
          aria-label="Color theme"
          className={cn("absolute end-0 top-full z-50 mt-2 w-48 rounded-2xl border border-border bg-popover p-1.5 text-popover-foreground shadow-xl", menuClassName)}
        >
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={theme === t.id}
              onClick={() => choose(t.id)}
              className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-start font-semibold transition-colors hover:bg-primary/15"
            >
              <span aria-hidden="true" className="h-5 w-5 rounded-full border border-field" style={{ background: t.swatch }} />
              {t.label}
              {theme === t.id && <Check aria-hidden="true" className="ms-auto h-4 w-4 text-primary" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ThemeToggle;

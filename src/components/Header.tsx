import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import mark from "@/assets/cypel-mark.webp";
import ThemeToggle from "./ThemeToggle";
import { NAV_LINKS, WHATSAPP_URL } from "@/lib/site";

const Header = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 768px)");
    const onDesktop = () => desktop.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="shell flex h-16 items-center justify-between gap-2 md:h-20">
        <a href="#main" onClick={() => setOpen(false)} className="flex min-h-11 items-center gap-2.5">
          <img src={mark} alt="" width={125} height={144} className="emblem h-10 w-auto md:h-11" />
          <span className="font-display text-xl font-bold tracking-tight max-[359px]:sr-only md:text-2xl">Cypel</span>
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1 lg:gap-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav-link">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 md:gap-2">
          <ThemeToggle />
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-11 !px-4 !text-base sm:!px-5">
            Book a call
          </a>
          <button
            type="button"
            className="-me-2.5 grid h-11 w-11 place-items-center rounded-full md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        data-open={open}
        className="mobile-menu md:hidden"
      >
        <ul className="shell flex flex-col py-6">
          {NAV_LINKS.map((l) => (
            <li key={l.href} className="border-b border-border last:border-0">
              <a href={l.href} onClick={() => setOpen(false)} className="block py-5 font-display text-3xl font-semibold tracking-tight">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;

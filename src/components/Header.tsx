import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import mark from "@/assets/cypel-mark.webp";
import ServicesMenu from "./ServicesMenu";
import ThemeToggle from "./ThemeToggle";
import { SERVICE_GROUPS } from "@/lib/services";
import { NAV_LINKS } from "@/lib/site";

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
      <div className="shell flex h-16 items-center justify-between gap-2 md:h-[4.5rem]">
        <a href="#main" onClick={() => setOpen(false)} className="flex min-h-11 items-center gap-2.5">
          <img src={mark} alt="" width={125} height={144} className="emblem h-9 w-auto md:h-10" />
          <span className="font-display text-xl font-bold tracking-tight max-[359px]:sr-only ">Cypel</span>
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1 lg:gap-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                {l.href === "#services" ? <ServicesMenu /> : <a href={l.href} className="nav-link">{l.label}</a>}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 md:gap-2">
          <ThemeToggle menuClassName="max-md:-end-16" />
          <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary !min-h-11 !px-4 !text-base sm:!px-5">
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
              {l.href === "#services" ? (
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-5 font-display text-3xl font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                    {l.label}
                    <ChevronDown aria-hidden="true" className="h-7 w-7 text-primary transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="pb-4">
                    {[...SERVICE_GROUPS, { id: "services", title: "See all services" }].map((g) => (
                      <li key={g.id}>
                        <a href={`#${g.id}`} onClick={() => setOpen(false)} className="flex min-h-12 items-center text-xl font-semibold text-muted-foreground">
                          {g.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <a href={l.href} onClick={() => setOpen(false)} className="block py-5 font-display text-3xl font-semibold tracking-tight">
                  {l.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;

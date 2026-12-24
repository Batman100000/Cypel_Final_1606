import { PointerEvent, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SERVICE_GROUPS, serviceId } from "@/lib/services";

/** Desktop "Services" item: opens a panel with every service, grouped by type. */
const ServicesMenu = () => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const leaveTimer = useRef<number>();
  const close = () => setOpen(false);

  // The short delay lets the mouse cross the gap between the button and the panel.
  const onLeave = (e: PointerEvent) => {
    if (e.pointerType === "mouse") leaveTimer.current = window.setTimeout(close, 300);
  };
  const onEnter = () => window.clearTimeout(leaveTimer.current);

  useEffect(() => () => window.clearTimeout(leaveTimer.current), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onOutside = (e: Event) => !rootRef.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [open]);

  return (
    <div ref={rootRef} onPointerEnter={onEnter} onPointerLeave={onLeave}>
      <button
        ref={buttonRef}
        type="button"
        className="nav-link gap-1"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="services-menu"
      >
        Services
        <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        id="services-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100svh-4.5rem)] overflow-y-auto border-y border-border bg-background shadow-xl"
      >
        <div className="shell py-7">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-3 xl:grid-cols-5">
            {SERVICE_GROUPS.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} onClick={close} className="block py-1 font-display text-lg font-bold leading-snug tracking-tight hover:text-primary">
                  {g.title}
                </a>
                <ul className="mt-1.5">
                  {g.services.map((s) => (
                    <li key={s.title}>
                      <a href={`#${serviceId(s.title)}`} onClick={close} className="block py-1.5 text-base leading-snug text-muted-foreground underline-offset-4 hover:text-primary hover:underline">
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <a href="#services" onClick={close} className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-primary underline-offset-4 hover:underline">
            See all services
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ServicesMenu;

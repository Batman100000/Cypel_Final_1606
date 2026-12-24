import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { Plus } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { SERVICE_GROUPS, serviceId } from "@/lib/services";

const Services = () => {
  const isMobile = useIsMobile();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });

  return (
    <section id="services" className="py-20 md:py-32">
      <div className="shell">
        <h2 className="section-title">Security services, from strategy to audit</h2>

        {/* One circuit line runs through all four groups and fills as you scroll */}
        <div ref={ref} className="relative mt-12 space-y-14 ps-8 md:mt-20 md:space-y-24 md:ps-14">
          <div aria-hidden="true" className="absolute bottom-0 start-[5px] top-3 w-0.5 bg-border">
            <motion.div className="h-full w-full origin-top bg-primary" style={{ scaleY: scrollYProgress }} />
          </div>

          {SERVICE_GROUPS.map((g) => (
            <div key={g.title} id={g.id} className="relative scroll-mt-8 lg:grid lg:grid-cols-[17rem_1fr] lg:gap-12">
              <span
                aria-hidden="true"
                className="absolute -start-8 top-2 h-3 w-3 rounded-full border-2 border-primary bg-background md:-start-14 md:top-3"
              />
              <h3 className="font-display text-2xl font-bold leading-tight tracking-tight md:text-3xl">{g.title}</h3>

              {isMobile ? (
                <div className="mt-3">
                  {g.services.map((s) => (
                    <details key={s.title} className="service border-b border-border last:border-0">
                      <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-3 text-lg font-semibold">
                        {s.title}
                        <Plus aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
                      </summary>
                      <p className="pb-5 pe-8 leading-relaxed text-muted-foreground">{s.description}</p>
                    </details>
                  ))}
                </div>
              ) : (
                <ul className="mt-6 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:mt-1">
                  {g.services.map((s) => (
                    <li key={s.title} id={serviceId(s.title)} className="service-item scroll-mt-8">
                      <h4 className="text-xl font-bold">{s.title}</h4>
                      <p className="mt-2 leading-relaxed text-muted-foreground">{s.description}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

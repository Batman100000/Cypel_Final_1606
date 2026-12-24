import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { Plus } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

const groups = [
  {
    title: "Leadership & risk",
    services: [
      { title: "vCISO Services", description: "Strategic security leadership on demand. Develop security roadmaps, manage risk posture, and provide executive-level guidance." },
      { title: "Risk & Security Strategy", description: "Strategic recommendations aligned with business objectives and growth plans, translating risk into board-level decisions." },
      { title: "Risk Assessment", description: "Structured risk assessments aligned with NIST, ISO 31000, and industry frameworks, quantifying exposure and prioritizing remediation." },
      { title: "Third-Party Risk Management", description: "Build and lead enterprise TPRM programs from the ground up, achieving significant cost savings and risk reduction." },
      { title: "Incident Response Planning", description: "Formal incident response plans, crisis management workflows, and leadership exercises, so everyone knows their role before an incident." },
    ],
  },
  {
    title: "Compliance & privacy",
    services: [
      { title: "GRC & Compliance", description: "Navigate complex regulatory frameworks including SOC 2, ISO 27001, PCI DSS, NIST, SOX ITGC, and NYDFS with zero-finding audits." },
      { title: "Security Certifications", description: "Readiness and audit support for SOC 2 Type 2, ISO 27001, PCI DSS, and HIPAA compliance." },
      { title: "DPO Services", description: "Outsourced Data Protection Officer for GDPR, CCPA, and Israeli Privacy Law compliance: privacy programs, DPIAs, and data subject rights." },
      { title: "DDQ & Security Questionnaires", description: "Expert handling of due diligence questionnaires, RFPs, and vendor security assessments, with accurate, timely responses that accelerate sales cycles." },
      { title: "Security Go-To-Market", description: "Client trust and assurance programs that help you win enterprise accounts: security documentation, trust materials, and support through due diligence." },
    ],
  },
  {
    title: "People & awareness",
    services: [
      { title: "Security Awareness Training", description: "Innovative awareness programs that achieve measurable results, with up to 80% phishing risk reduction." },
      { title: "AI Phishing Campaigns", description: "Realistic, AI-powered phishing simulations that adapt to your team. Measure exposure, train in the moment, and shrink risk over time." },
      { title: "Security Awareness Sessions", description: "Engaging live sessions and workshops for teams and leadership: practical, story-driven, and tailored to your industry and threats." },
    ],
  },
  {
    title: "AI, cloud & secure building",
    services: [
      { title: "AI Security", description: "Navigate the evolving landscape of AI security, ensuring your organization uses AI safely and compliantly." },
      { title: "Cloud Security Posture", description: "Cloud configuration reviews, posture management (CSPM), and infrastructure hardening, with findings prioritized by business risk." },
      { title: "Security AI Agents", description: "Design, deploy, and govern AI agents for security operations: triage, compliance evidence, threat analysis, and risk workflows." },
      { title: "AI Agents", description: "Custom AI agents that automate workflows, handle repetitive tasks, and scale your team, designed, deployed, and governed responsibly." },
      { title: "Secure AI Engineering", description: "Rapid, AI-assisted product development. Turn ideas into working software in days, not months, with security baked in from day one." },
      { title: "Secure Websites", description: "Modern landing pages, portfolios, and marketing sites that convert, with security and performance built in." },
    ],
  },
];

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

          {groups.map((g) => (
            <div key={g.title} className="relative lg:grid lg:grid-cols-[17rem_1fr] lg:gap-12">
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
                    <li key={s.title}>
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

const outcomes = [
  { metric: "Zero", label: "audit findings", description: "Compliance audits with perfect records" },
  { metric: "80%", label: "phishing risk reduction", description: "Through innovative security awareness programs" },
  { metric: "$350K", label: "annual cost savings", description: "Via strategic TPRM program implementation" },
  { metric: "$5M+", label: "budget management", description: "Security investments with measurable ROI" },
];

const sectors = [
  { name: "Crypto & Digital Assets", detail: "Enterprise engagements" },
  { name: "Fintech & Trading Platforms", detail: "Multi-year programs" },
  { name: "Banking & Financial Services", detail: "Regulated environments" },
  { name: "SaaS & Technology", detail: "Growth-stage partners" },
];

const frameworks = [
  { title: "Audits led", items: ["SOC 2 Type 2", "ISO 27001", "ISO 27017", "ISO 27018", "PCI DSS Level 1", "Cyber Essentials", "FedRAMP"] },
  { title: "Regulatory programs directed", items: ["NIST", "SOX ITGC", "NYDFS", "FINRA"] },
  { title: "Professional credentials", items: ["CISO – Chief Information Security Officer", "DPO – Data Privacy Officer"] },
];

const experience = [
  { title: "Board & executive reporting", description: "Established and chaired risk management and security committee reporting, translating technical risk into clear business ROI for the board." },
  { title: "Third-party risk programs", description: "Built TPRM and vendor risk programs from the ground up, including an automated, enterprise-wide program with a custom in-house application." },
  { title: "Incident & crisis readiness", description: "Designed formal incident response plans and crisis management workflows." },
  { title: "Security go-to-market", description: "Built client trust and assurance frameworks that help win enterprise accounts, close due diligence, and accelerate deal cycles." },
  { title: "PCI DSS Level 1 leadership", description: "Served as designated officer and led a 15-member cross-functional team, achieving and maintaining certification across global financial infrastructure." },
  { title: "Infrastructure & cloud security", description: "Ran budget-managed initiatives in infrastructure hardening, cloud security posture management (CSPM), and active threat mitigation." },
];

const Results = () => (
  <section id="results" className="on-dark bg-deep py-14 text-deep-foreground md:py-20">
    <div className="shell">
      <h2 className="section-title">Results you can take to the board</h2>

      <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-7 md:mt-10 md:gap-x-8 lg:grid-cols-4">
        {outcomes.map((o) => (
          <li key={o.metric} className="border-t border-white/15 pt-4">
            <span className="block font-display text-[clamp(1.875rem,1.4rem+2vw,3rem)] font-bold leading-none tracking-[-0.04em]">
              {o.metric}
            </span>
            <span className="mt-2 block text-lg font-bold leading-snug">{o.label}</span>
            <span className="mt-1 block text-base leading-snug text-deep-muted">{o.description}</span>
          </li>
        ))}
      </ul>

      <div className="mt-10 border-t border-white/15 pt-10 md:mt-12 md:pt-12">
        <h3 className="font-display text-xl font-bold tracking-tight md:text-2xl">Hands-on experience</h3>
        <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {experience.map((e) => (
            <li key={e.title}>
              <h4 className="text-lg font-bold">{e.title}</h4>
              <p className="mt-1 text-base leading-normal text-deep-muted">{e.description}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 grid gap-10 border-t border-white/15 pt-10 md:mt-12 md:grid-cols-[1.4fr_1fr] md:gap-12 md:pt-12">
        <div>
          <h3 className="font-display text-xl font-bold tracking-tight md:text-2xl">Certifications & compliance</h3>
          {frameworks.map((f) => (
            <div key={f.title} className="mt-5">
              <h4 className="text-base font-semibold text-deep-muted">{f.title}</h4>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {f.items.map((i) => (
                  <li key={i} className="rounded-full border border-white/30 px-3 py-1 text-base font-semibold">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div>
          <h3 className="font-display text-xl font-bold tracking-tight md:text-2xl">Industry experience</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-1">
            {sectors.map((s) => (
              <li key={s.name}>
                <div className="text-base font-semibold">{s.name}</div>
                <div className="text-base text-deep-muted">{s.detail}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Results;

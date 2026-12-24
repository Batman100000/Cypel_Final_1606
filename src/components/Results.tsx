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
  { title: "Professional credentials", items: ["CISO Certified"] },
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
  <section id="results" className="on-dark bg-deep py-20 text-deep-foreground md:py-32">
    <div className="shell">
      <h2 className="section-title">Results you can take to the board</h2>

      <ul className="mt-10 md:mt-16">
        {outcomes.map((o) => (
          <li
            key={o.metric}
            className="grid items-baseline gap-x-10 border-t border-white/15 py-6 md:grid-cols-[minmax(17rem,1fr)_1fr_1fr] md:py-7"
          >
            <span className="font-display text-[clamp(3.25rem,2rem+5vw,5.5rem)] font-bold leading-none tracking-[-0.04em]">
              {o.metric}
            </span>
            <span className="mt-3 text-xl font-bold md:mt-0 md:text-2xl">{o.label}</span>
            <span className="mt-1 text-lg text-deep-muted md:mt-0">{o.description}</span>
          </li>
        ))}
      </ul>

      <div className="mt-14 border-t border-white/15 pt-14 md:mt-16 md:pt-16">
        <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Hands-on experience</h3>
        <ul className="mt-8 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {experience.map((e) => (
            <li key={e.title}>
              <h4 className="text-xl font-bold">{e.title}</h4>
              <p className="mt-2 leading-relaxed text-deep-muted">{e.description}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14 grid gap-14 border-t border-white/15 pt-14 md:mt-16 md:grid-cols-[1.4fr_1fr] md:gap-16 md:pt-16">
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Certifications & compliance</h3>
          {frameworks.map((f) => (
            <div key={f.title} className="mt-7">
              <h4 className="text-lg font-semibold text-deep-muted">{f.title}</h4>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {f.items.map((i) => (
                  <li key={i} className="rounded-full border border-white/30 px-4 py-2 font-semibold">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Industry experience</h3>
          <ul className="mt-7 space-y-4">
            {sectors.map((s) => (
              <li key={s.name}>
                <div className="text-lg font-semibold">{s.name}</div>
                <div className="text-deep-muted">{s.detail}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Results;

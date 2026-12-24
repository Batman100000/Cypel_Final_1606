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

const certifications = ["SOC 2 Type 2", "ISO 27001/17/18", "PCI DSS Level 1", "CISO Certified"];

const Results = () => (
  <section id="results" className="on-dark bg-deep py-20 text-deep-foreground md:py-32">
    <div className="shell">
      <h2 className="section-title">Proven results</h2>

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

      <div className="mt-14 grid gap-14 border-t border-white/15 pt-14 md:mt-16 md:grid-cols-2 md:gap-16 md:pt-16">
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight">Industry experience</h3>
          <ul className="mt-5 space-y-4">
            {sectors.map((s) => (
              <li key={s.name}>
                <div className="text-lg font-semibold">{s.name}</div>
                <div className="text-deep-muted">{s.detail}</div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight">Certifications & compliance</h3>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {certifications.map((c) => (
              <li key={c} className="rounded-full border border-white/30 px-4 py-2 font-semibold">{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Results;

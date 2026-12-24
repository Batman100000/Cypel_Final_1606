const facts = [
  { value: "15+", label: "years of experience" },
  { value: "100+", label: "projects" },
  { value: "24/7", label: "support" },
];

const values = [
  { title: "Integrity first", description: "Transparent, honest, and ethical in every engagement." },
  { title: "Results-driven", description: "Measurable impact and tangible security improvements." },
  { title: "Partnership", description: "We work as an extension of your team, not just a vendor." },
  { title: "Innovation", description: "AI and modern approaches for security that scales." },
];

const About = () => (
  <section id="about" className="bg-secondary py-20 md:py-32">
    <div className="shell">
      <h2 className="max-w-[18ch] font-display text-[clamp(2rem,1.2rem+3vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.03em]">
        Security shouldn't be a barrier to business. It should be an enabler.
      </h2>

      <div className="mt-10 grid gap-12 md:mt-16 md:grid-cols-[1.2fr_1fr] md:gap-20">
        <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed">
          <p>
            Cypel is a boutique cybersecurity firm specializing in strategic security leadership, GRC, and
            compliance. We work with enterprises and fintechs to build robust security programs that scale
            with their growth.
          </p>
          <p>
            Every organization is unique, and so is our approach. We listen, assess, and build tailored
            solutions that fit your risk tolerance, budget, and business goals.
          </p>
          <p>
            Whether you need a virtual CISO, help achieving SOC 2, or AI security guidance, we bring a proven
            track record of zero-finding audits and measurable risk reduction.
          </p>
        </div>

        <dl className="self-start">
          {facts.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-4 border-b border-primary/20 py-4 first:pt-0">
              <dt className="text-lg text-muted-foreground">{f.label}</dt>
              <dd className="order-first font-display text-3xl font-bold tabular-nums text-primary">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ul className="mt-16 grid gap-x-8 gap-y-8 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
        {values.map((v) => (
          <li key={v.title}>
            <h3 className="font-display text-lg font-bold">{v.title}</h3>
            <p className="mt-1.5 leading-relaxed text-muted-foreground">{v.description}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default About;

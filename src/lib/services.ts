/** Shown in the Services section and in the header's Services menu. */
export const SERVICE_GROUPS = [
  {
    id: "leadership",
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
    id: "compliance",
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
    id: "awareness",
    title: "People & awareness",
    services: [
      { title: "Security Awareness Training", description: "Innovative awareness programs that achieve measurable results, with up to 80% phishing risk reduction." },
      { title: "AI Phishing Campaigns", description: "Realistic, AI-powered phishing simulations that adapt to your team. Measure exposure, train in the moment, and shrink risk over time." },
      { title: "Security Awareness Sessions", description: "Engaging live sessions and workshops for teams and leadership: practical, story-driven, and tailored to your industry and threats." },
    ],
  },
  {
    id: "ai-cloud",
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

/** Anchor for one service, such as "service-vciso-services". */
export const serviceId = (title: string) => `service-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

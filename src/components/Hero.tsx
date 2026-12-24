import emblem from "@/assets/cypel-emblem.webp";
import CircuitTraces from "./CircuitTraces";

const Hero = () => (
  <section className="overflow-hidden">
    <div className="shell grid items-center md:min-h-[min(calc(100svh-4.5rem),42rem)] md:grid-cols-[1.1fr_1fr] md:gap-8">
      <div className="relative z-10 pt-6 md:py-12">
        <h1 className="font-display text-[clamp(1.375rem,6.7vw,2.25rem)] font-bold leading-[1.1] md:text-[clamp(1.75rem,0.75rem+2.6vw,3.25rem)] md:leading-[1.1] tracking-[-0.035em]">
          <span className="block">Protect your business.</span>{" "}
          <span className="block">Pass the audit.</span>{" "}
          <span className="block">Get certified.</span>{" "}
          <span className="block">Win the deal.</span>
        </h1>
        <p className="mt-4 max-w-[34rem] text-lg leading-normal md:mt-6 md:leading-relaxed text-muted-foreground">
          vCISO, privacy and AI security, plus SOC 2, ISO 27001 and PCI DSS readiness
          for enterprises and fintechs.
        </p>
        <div className="mt-5 flex flex-wrap md:mt-8 gap-3">
          <a href="#contact" className="btn btn-primary flex-1 sm:flex-none">
            Say hello
          </a>
          <a href="#services" className="btn btn-quiet flex-1 sm:flex-none">See services</a>
        </div>
      </div>

      <div className="relative mx-auto mt-3 aspect-square w-[clamp(12.5rem,calc(100svh-27rem),86%)] max-w-[21rem] md:mt-0 md:w-[82%] md:max-w-[27rem]">
        <div aria-hidden="true" className="emblem-light absolute inset-[8%] rounded-full" />
        <CircuitTraces className="absolute left-1/2 top-1/2 w-full max-w-none -translate-x-1/2 -translate-y-1/2 md:w-[130%]" />
        <img
          src={emblem}
          alt="Cypel emblem: a purple apple etched with circuit lines around a phoenix shield"
          width={470}
          height={450}
          fetchPriority="high"
          className="emblem absolute left-1/2 top-1/2 w-[56%] -translate-x-1/2 -translate-y-1/2 md:w-[62%]"
        />
      </div>
    </div>
  </section>
);

export default Hero;

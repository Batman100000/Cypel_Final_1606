import emblem from "@/assets/cypel-emblem.webp";
import CircuitTraces from "./CircuitTraces";

const Hero = () => (
  <section className="overflow-hidden">
    <div className="shell grid items-center md:min-h-[min(calc(100svh-5rem),50rem)] md:grid-cols-[1.1fr_1fr] md:gap-8">
      <div className="relative z-10 pt-12 md:py-16">
        <h1 className="font-display text-[clamp(2.5rem,1.2rem+4.6vw,4.75rem)] font-bold leading-[1.04] tracking-[-0.035em]">
          <span className="block">Protect your business.</span>{" "}
          <span className="block">Pass the audit.</span>{" "}
          <span className="block">Win the deal.</span>
        </h1>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted-foreground md:text-xl">
          Virtual CISO, compliance, privacy and AI security for enterprises and fintechs.
          Proven expertise, measurable results.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className="btn btn-primary flex-1 sm:flex-none">
            Say hello
          </a>
          <a href="#services" className="btn btn-quiet flex-1 sm:flex-none">See services</a>
        </div>
      </div>

      <div className="relative mx-auto mt-10 aspect-square w-full max-w-[26rem] md:mt-0 md:max-w-none">
        <div aria-hidden="true" className="emblem-light absolute inset-[8%] rounded-full" />
        <CircuitTraces className="absolute left-1/2 top-1/2 w-[125%] max-w-none -translate-x-1/2 -translate-y-1/2 md:w-[130%]" />
        <img
          src={emblem}
          alt="Cypel emblem: a purple apple etched with circuit lines around a phoenix shield"
          width={470}
          height={450}
          fetchPriority="high"
          className="emblem absolute left-1/2 top-1/2 w-[62%] -translate-x-1/2 -translate-y-1/2"
        />
      </div>
    </div>
  </section>
);

export default Hero;

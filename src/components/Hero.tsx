import emblem from "@/assets/cypel-emblem.webp";
import CircuitTraces from "./CircuitTraces";

const Hero = () => (
  <section className="overflow-hidden">
    <div className="shell grid items-center md:min-h-[min(calc(100svh-5rem),50rem)] md:grid-cols-[1.1fr_1fr] md:gap-8">
      <div className="relative z-10 pt-6 md:py-16">
        <h1 className="font-display text-[clamp(1.5rem,7.9vw,2.75rem)] font-bold leading-[1.1] md:text-[clamp(2.5rem,1.2rem+4.6vw,4.75rem)] md:leading-[1.04] tracking-[-0.035em]">
          <span className="block">Protect your business.</span>{" "}
          <span className="block">Pass the audit.</span>{" "}
          <span className="block">Win the deal.</span>
        </h1>
        <p className="mt-4 max-w-[34rem] text-lg leading-normal md:mt-6 md:leading-relaxed text-muted-foreground md:text-xl">
          Virtual CISO, compliance, privacy and AI security for enterprises and fintechs.
          Proven expertise, measurable results.
        </p>
        <div className="mt-5 flex flex-wrap md:mt-8 gap-3">
          <a href="#contact" className="btn btn-primary flex-1 sm:flex-none">
            Say hello
          </a>
          <a href="#services" className="btn btn-quiet flex-1 sm:flex-none">See services</a>
        </div>
      </div>

      <div className="relative mx-auto mt-3 aspect-square w-[clamp(14rem,calc(100svh-24.5rem),100%)] max-w-[26rem] md:mt-0 md:w-full md:max-w-none">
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

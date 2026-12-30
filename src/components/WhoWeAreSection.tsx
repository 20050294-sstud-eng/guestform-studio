import { APPROACH_STEPS, IMAGES } from '../data/content';
import { Reveal, SectionFooterBar } from './MotionPrimitives';

export function WhoWeAreSection() {
  return (
    <section
      id="who-we-are"
      className="relative bg-[#141413] text-[#F6F2E9] py-24 md:py-36 scroll-mt-20"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C2A97D] mb-10 md:mb-14">
            02 / WHO WE ARE
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
          {/* Left Manifesto */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <h2 className="font-serif font-normal text-[clamp(2.7rem,5.8vw,5rem)] leading-[1.04] tracking-[-0.02em] text-[#F6F2E9]">
                Creative thinking.
                <br />
                <span className="italic text-[#F6F2E9]/95">Hospitality understanding.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-10 md:mt-14 text-lg sm:text-xl font-light leading-[1.68] text-[#BEB7AB] max-w-2xl">
                GUESTFORM Studio is a food-focused content and digital marketing studio helping
                cafés and restaurants build a distinctive online presence through thoughtful visuals,
                storytelling and consistent communication.
              </p>
            </Reveal>

            {/* Subtle horizontal editorial photography strip */}
            <Reveal delay={0.28} className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 max-w-2xl">
              <div className="aspect-[4/3] overflow-hidden bg-[#1B1A18] group">
                <img
                  src={IMAGES.lensPeople}
                  alt="Artisan barista pouring latte art on warm walnut espresso counter"
                  className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
                  loading="lazy"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden bg-[#1B1A18] group">
                <img
                  src={IMAGES.heroDining}
                  alt="Warm candlelit fine dining dish on handmade matte stoneware"
                  className="w-full h-full object-cover object-[65%_55%] transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>

          {/* Right Vertical Gold Hairline + OUR APPROACH (Faithful to Slide 3) */}
          <div className="lg:col-span-5 lg:border-l lg:border-[#C2A97D]/70 lg:pl-14 lg:py-4">
            <Reveal delay={0.2}>
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C2A97D] mb-8 md:mb-10">
                OUR APPROACH
              </p>

              <ol className="space-y-6 md:space-y-8">
                {APPROACH_STEPS.map((step, index) => (
                  <li
                    key={step}
                    className="group flex items-baseline gap-5 pb-5 border-b border-[#F6F2E9]/10 last:border-b-0 transition-colors"
                  >
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#C2A97D]/75 tabular-nums group-hover:text-[#C2A97D] transition-colors">
                      0{index + 1}
                    </span>
                    <span className="font-serif text-3xl sm:text-[34px] md:text-[38px] leading-[1.15] font-normal text-[#F6F2E9] transition-transform duration-500 ease-out group-hover:translate-x-2">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>

        <SectionFooterBar label="ABOUT US" index="03" tone="dark" />
      </div>
    </section>
  );
}

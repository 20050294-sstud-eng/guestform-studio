import { IMAGES } from '../data/content';
import { GoldRule, Reveal, SectionFooterBar } from './MotionPrimitives';

export function PointOfViewSection() {
  return (
    <section
      id="point-of-view"
      className="relative bg-[#F6F2E9] text-[#141413] py-24 md:py-36 scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#7E7466] mb-10 md:mb-14">
            <span className="text-[#C2A97D] mr-2">01</span> / OUR POINT OF VIEW
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <Reveal delay={0.08}>
              <h2 className="font-serif font-normal text-[clamp(2.8rem,6.2vw,5.4rem)] leading-[1.02] tracking-[-0.02em] text-[#141413]">
                Great food deserves
                <br />
                to be <span className="italic">remembered.</span>
              </h2>
            </Reveal>

            <GoldRule className="w-24 my-12 md:my-16" delay={0.2} />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-end">
              <Reveal delay={0.18} className="md:col-span-8">
                <p className="text-lg sm:text-xl md:text-[22px] font-light leading-[1.6] text-[#7E7466] max-w-xl">
                  A restaurant is more than a menu. It is the atmosphere, the people, the details
                  and the moments that bring guests back.
                </p>
              </Reveal>

              <Reveal delay={0.28} className="md:col-span-4 md:border-l md:border-[#DAD3C7] md:pl-7">
                <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.14em] leading-[1.6] text-[#141413]">
                  WE TURN
                  <br />
                  DINING INTO
                  <br />
                  <span className="text-[#8E7347]">DESIRABILITY.</span>
                </p>
              </Reveal>
            </div>
          </div>

          {/* Right Sunlit Atmosphere Frame */}
          <Reveal delay={0.22} className="lg:col-span-5 lg:mt-6">
            <figure className="group relative">
              <div className="aspect-[3/4] overflow-hidden bg-[#ECE5D7]">
                <img
                  src={IMAGES.povAtmosphere}
                  alt="Sunlit minimalist café table beside warm ivory limewash wall with croissant and ceramic flat white"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#7E7466]">
                <span>Light, Texture &amp; Quiet Ritual</span>
                <span className="text-[#C2A97D]">Study 01</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <SectionFooterBar label="POINT OF VIEW" index="02" tone="light" />
      </div>
    </section>
  );
}

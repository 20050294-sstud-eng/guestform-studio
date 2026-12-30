import { ArrowUpRight } from 'lucide-react';
import { PARTNER_OUTCOMES, PARTNER_TYPES } from '../data/content';
import { Reveal, SectionFooterBar } from './MotionPrimitives';

export function PartnerWithUsSection() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="partner-with-us"
      className="relative bg-[#F6F2E9] text-[#141413] py-24 md:py-36 scroll-mt-20"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#7E7466] mb-8 md:mb-10">
            <span className="text-[#C2A97D] mr-2">07</span> / WHO WE PARTNER WITH
          </p>
          <h2 className="font-serif font-normal text-[clamp(2.8rem,6vw,5.1rem)] leading-[1.03] tracking-[-0.02em] text-[#141413] mb-16 md:mb-24">
            For places with a <span className="italic">story to tell.</span>
          </h2>
        </Reveal>

        {/* Split Layout Faithful to Slide 8 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <ul className="space-y-5 md:space-y-6">
                {PARTNER_TYPES.map((type, idx) => (
                  <li
                    key={type}
                    className="group flex items-baseline gap-5 pb-5 border-b border-[#DAD3C7]"
                  >
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#C2A97D] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-xl sm:text-2xl md:text-[26px] font-light text-[#7E7466] group-hover:text-[#141413] group-hover:translate-x-2 transition-all duration-400">
                      {type}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-[#C2A97D] lg:pl-16 lg:py-2">
            <Reveal delay={0.2}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8E7347] mb-8 md:mb-10">
                LET&apos;S BUILD SOMETHING
              </p>

              <div className="space-y-3 md:space-y-4">
                {PARTNER_OUTCOMES.map((outcome) => (
                  <p
                    key={outcome}
                    className="font-serif text-4xl sm:text-5xl md:text-[54px] font-normal leading-[1.08] tracking-[-0.02em] text-[#141413]"
                  >
                    {outcome}
                  </p>
                ))}
              </div>

              <button
                type="button"
                onClick={scrollToContact}
                className="mt-12 group inline-flex items-center gap-3 px-8 py-4 bg-[#141413] text-[#F6F2E9] text-[11px] uppercase tracking-[0.22em] font-medium hover:bg-[#C2A97D] hover:text-[#141413] transition-all duration-400 cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </button>
            </Reveal>
          </div>
        </div>

        <SectionFooterBar label="PARTNERSHIP" index="08" tone="light" />
      </div>
    </section>
  );
}

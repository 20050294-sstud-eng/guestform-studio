import { useState } from 'react';
import { motion } from 'framer-motion';
import { VALUE_PILLARS } from '../data/content';
import { EDITORIAL_EASE, Reveal, SectionFooterBar } from './MotionPrimitives';

export function TheValueSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="the-value"
      className="relative bg-[#F6F2E9] text-[#141413] py-24 md:py-36 scroll-mt-20"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#7E7466] mb-8 md:mb-10">
            <span className="text-[#C2A97D] mr-2">05</span> / THE VALUE
          </p>
          <h2 className="font-serif font-normal text-[clamp(2.8rem,6vw,5.1rem)] leading-[1.03] tracking-[-0.02em] text-[#141413] mb-14 md:mb-20">
            Make every interaction <span className="italic">count.</span>
          </h2>
        </Reveal>

        {/* Minimalist Ruled Value Ledger (Faithful to Slide 6) */}
        <div
          className="border-t border-[#DAD3C7]"
          onMouseLeave={() => setHovered(null)}
        >
          {VALUE_PILLARS.map((pillar, index) => {
            const isActive = hovered === index;
            const isDimmed = hovered !== null && hovered !== index;
            return (
              <motion.div
                key={pillar.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.7, delay: index * 0.06, ease: EDITORIAL_EASE }}
                onMouseEnter={() => setHovered(index)}
                className={`group relative grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-center py-9 md:py-12 border-b border-[#DAD3C7] transition-all duration-400 ${
                  isDimmed ? 'opacity-45' : 'opacity-100'
                }`}
              >
                {/* Hover gold bottom hairline */}
                <span
                  className={`absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#C2A97D] transition-transform duration-500 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />

                <div className="md:col-span-4 flex items-center gap-4">
                  <span
                    className={`h-[1px] bg-[#C2A97D] transition-all duration-400 ${
                      isActive ? 'w-10' : 'w-4 opacity-60'
                    }`}
                  />
                  <span className="text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.22em] text-[#8E7347]">
                    {pillar.label}
                  </span>
                </div>

                <div className="md:col-span-8 flex items-center justify-between gap-6">
                  <p className="font-serif text-2xl sm:text-3xl md:text-[36px] font-normal leading-[1.2] text-[#141413] transition-transform duration-400 group-hover:translate-x-2">
                    {pillar.description}
                  </p>
                  <span className="hidden md:inline-block text-[11px] tracking-[0.2em] text-[#7E7466]/60 tabular-nums">
                    0{index + 1}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <SectionFooterBar label="VALUE" index="06" tone="light" />
      </div>
    </section>
  );
}

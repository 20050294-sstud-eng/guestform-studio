import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/content';
import { EDITORIAL_EASE, Reveal, SectionFooterBar } from './MotionPrimitives';

export function WhatWeDoSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex];

  const handleInquiry = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="what-we-do"
      className="relative bg-[#F6F2E9] text-[#141413] py-24 md:py-36 scroll-mt-20"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#7E7466] mb-8 md:mb-10">
            <span className="text-[#C2A97D] mr-2">03</span> / WHAT WE DO
          </p>
          <h2 className="font-serif font-normal text-[clamp(2.8rem,6vw,5.1rem)] leading-[1.02] tracking-[-0.02em] text-[#141413] mb-14 md:mb-20">
            Content with a <span className="italic">purpose.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Interactive Service Cards Ledger */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2">
            {SERVICES.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <motion.button
                  key={service.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.7, delay: index * 0.05, ease: EDITORIAL_EASE }}
                  className={`group text-left py-8 border-b transition-all duration-400 cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? 'border-[#C2A97D]'
                      : 'border-[#DAD3C7] hover:border-[#141413]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`text-[11px] font-medium tracking-[0.22em] tabular-nums transition-colors duration-300 ${
                          isActive ? 'text-[#8E7347]' : 'text-[#C2A97D]'
                        }`}
                      >
                        {service.number}
                      </span>
                      <ArrowUpRight
                        className={`w-4 h-4 transition-all duration-300 ${
                          isActive
                            ? 'text-[#141413] translate-x-0.5 -translate-y-0.5 opacity-100'
                            : 'text-[#7E7466] opacity-40 group-hover:opacity-100'
                        }`}
                        strokeWidth={1.4}
                      />
                    </div>

                    <h3 className="text-xl md:text-[22px] font-medium tracking-[-0.01em] text-[#141413] mb-2.5 group-hover:translate-x-0.5 transition-transform duration-300">
                      {service.title}
                    </h3>
                    <p className="text-[15px] font-light leading-[1.6] text-[#7E7466]">
                      {service.description}
                    </p>
                  </div>

                  {/* Mobile inline expanded details */}
                  <div
                    className={`lg:hidden overflow-hidden transition-all duration-500 ${
                      isActive ? 'max-h-40 mt-5 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <ul className="space-y-1.5 pt-3 border-t border-[#DAD3C7]/70 text-[12px] text-[#141413]/80">
                      {service.details.map((detail) => (
                        <li key={detail} className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-[#C2A97D]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Sticky Editorial Service Preview Pane (Desktop) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className="bg-[#FBF9F4] border border-[#DAD3C7]/80 p-5 md:p-6">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#ECE5D7]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeService.number}
                    src={activeService.image}
                    alt={activeService.imageAlt}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`meta-${activeService.number}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                  className="pt-6"
                >
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#8E7347] mb-2">
                    <span>{activeService.focusLabel}</span>
                    <span className="tabular-nums">
                      {activeService.number} / 06
                    </span>
                  </div>
                  <h4 className="font-serif text-3xl font-normal text-[#141413] mb-4">
                    {activeService.title}
                  </h4>
                  <ul className="space-y-2 pb-5 border-b border-[#DAD3C7] text-[13px] font-light text-[#7E7466]">
                    {activeService.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-3">
                        <span className="w-3 h-[1px] bg-[#C2A97D]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={handleInquiry}
                    className="mt-5 editorial-link text-[11px] uppercase tracking-[0.22em] text-[#141413] hover:text-[#8E7347] transition-colors cursor-pointer"
                  >
                    <span>Enquire About This Service</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <SectionFooterBar label="SERVICES" index="04" tone="light" />
      </div>
    </section>
  );
}

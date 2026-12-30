import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/content';
import { EDITORIAL_EASE, Reveal, SectionFooterBar } from './MotionPrimitives';

export function HowWeWorkSection() {
  return (
    <section
      id="how-we-work"
      className="relative bg-[#141413] text-[#F6F2E9] py-24 md:py-36 scroll-mt-20"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C2A97D] mb-8 md:mb-10">
            04 / HOW WE WORK
          </p>
          <h2 className="font-serif font-normal text-[clamp(2.7rem,5.8vw,4.9rem)] leading-[1.04] tracking-[-0.02em] text-[#F6F2E9] mb-16 md:mb-24">
            A clear process. <span className="italic">A considered result.</span>
          </h2>
        </Reveal>

        {/* 5-Step Horizontal Editorial Timeline (Faithful to Slide 5) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {PROCESS_STEPS.map((step, index) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, delay: index * 0.08, ease: EDITORIAL_EASE }}
              className="group relative flex flex-col"
            >
              <span className="text-[12px] font-medium tracking-[0.22em] text-[#C2A97D] tabular-nums mb-5">
                {step.number}
              </span>

              {/* Animated Gold Rule */}
              <div className="relative h-[1.5px] w-full bg-[#F6F2E9]/14 mb-8 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.9, delay: 0.15 + index * 0.1, ease: EDITORIAL_EASE }}
                  style={{ originX: 0 }}
                  className="absolute inset-0 bg-[#C2A97D]"
                />
              </div>

              <h3 className="font-serif text-3xl font-normal text-[#F6F2E9] mb-4 group-hover:text-[#C2A97D] transition-colors duration-300">
                {step.title}
              </h3>

              <p className="text-[15px] font-light leading-[1.68] text-[#BEB7AB]">
                {step.description}
              </p>
            </motion.article>
          ))}
        </div>

        <SectionFooterBar label="PROCESS" index="05" tone="dark" />
      </div>
    </section>
  );
}

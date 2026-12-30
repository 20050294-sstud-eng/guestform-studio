import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import { BRAND, HERO_REEL } from '../data/content';
import { EDITORIAL_EASE } from './MotionPrimitives';

export function HeroSection() {
  const [frameIndex, setFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % HERO_REEL.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const currentFrame = HERO_REEL[frameIndex];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className={`relative min-h-[100svh] flex flex-col justify-between bg-[#141413] text-[#F6F2E9] overflow-hidden film-grain ${
        isPlaying ? '' : 'motion-paused'
      }`}
    >
      {/* Full-Bleed Cinematic Crossfading Background Reel */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentFrame.src}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: EDITORIAL_EASE }}
            className="absolute inset-0"
          >
            <img
              src={currentFrame.src}
              alt={currentFrame.alt}
              className="w-full h-full object-cover object-[center_42%] animate-ken-burns opacity-78"
            />
          </motion.div>
        </AnimatePresence>

        {/* Carefully balanced editorial dark scrims for pristine legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#141413]/92 via-[#141413]/68 to-[#141413]/28" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141413] via-transparent to-[#141413]/55" />
      </div>

      {/* Top Spacer for Sticky Nav */}
      <div className="h-24 relative z-10" />

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-6 md:px-10 lg:px-14 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          className="mb-7 md:mb-9"
        >
          <p className="text-[11px] md:text-[12px] font-medium uppercase tracking-[0.28em] text-[#C2A97D]">
            {BRAND.name}
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.95, delay: 0.2, ease: EDITORIAL_EASE }}
            style={{ originX: 0 }}
            className="mt-5 h-[1.5px] w-24 bg-[#C2A97D]"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.15, ease: EDITORIAL_EASE }}
          className="max-w-4xl font-serif font-normal text-[clamp(3.3rem,8vw,7.4rem)] leading-[0.96] tracking-[-0.02em] text-[#F6F2E9]"
        >
          Beyond Service.
          <br />
          <span className="italic font-normal text-[#F6F2E9]">Into Experience.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.35, ease: EDITORIAL_EASE }}
          className="mt-10 md:mt-14 max-w-xl"
        >
          <p className="text-[11px] md:text-[12px] font-medium uppercase tracking-[0.26em] text-[#C2A97D] mb-4">
            {BRAND.pillarsLine}
          </p>
          <p className="text-xl sm:text-2xl md:text-[26px] font-light leading-[1.45] text-[#F6F2E9]/95">
            {BRAND.heroStatement}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="group inline-flex items-center gap-3 px-7 py-4 bg-[#C2A97D] text-[#141413] text-[11px] uppercase tracking-[0.22em] font-semibold transition-all duration-400 hover:bg-[#F6F2E9] cursor-pointer"
            >
              <span>Work With Us</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.6}
              />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('what-we-do')}
              className="editorial-link text-[11px] uppercase tracking-[0.22em] text-[#F6F2E9] hover:text-[#C2A97D] transition-colors cursor-pointer py-2"
            >
              <span>Explore Services</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Slide-Inspired Control & Metadata Bar */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-6 md:px-10 lg:px-14 pb-8 pt-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-[#F6F2E9]/12 pt-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#BEB7AB]">
              {BRAND.descriptor}
            </span>
            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#C2A97D]/70" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#C2A97D]/90">
              {currentFrame.caption}
            </span>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-6">
            {/* Ambient Reel Controls */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause background reel' : 'Play background reel'}
                className="w-8 h-8 rounded-full border border-[#F6F2E9]/20 flex items-center justify-center text-[#F6F2E9]/85 hover:border-[#C2A97D] hover:text-[#C2A97D] transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-3 h-3" strokeWidth={1.6} />
                ) : (
                  <Play className="w-3 h-3 ml-0.5" strokeWidth={1.6} />
                )}
              </button>
              <div className="flex items-center gap-2">
                {HERO_REEL.map((frame, i) => (
                  <button
                    key={frame.caption}
                    type="button"
                    onClick={() => setFrameIndex(i)}
                    aria-label={`View reel frame ${i + 1}`}
                    className={`h-[2px] transition-all duration-500 cursor-pointer ${
                      i === frameIndex ? 'w-8 bg-[#C2A97D]' : 'w-4 bg-[#F6F2E9]/30 hover:bg-[#F6F2E9]/60'
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollTo('point-of-view')}
              className="hidden sm:inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#BEB7AB] hover:text-[#C2A97D] transition-colors cursor-pointer"
            >
              <span>Scroll</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

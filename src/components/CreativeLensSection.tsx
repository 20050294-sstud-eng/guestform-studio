import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_STUDIES,
  LENS_PILLARS,
  type GalleryStudyItem,
  type LensCategory,
} from '../data/content';
import { EDITORIAL_EASE, Reveal, SectionFooterBar } from './MotionPrimitives';

const FILTER_TABS: LensCategory[] = ['ALL', 'THE FOOD', 'THE SPACE', 'THE PEOPLE', 'THE MOMENTS'];

export function CreativeLensSection() {
  const [selectedCategory, setSelectedCategory] = useState<LensCategory>('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleStudies: GalleryStudyItem[] =
    selectedCategory === 'ALL'
      ? GALLERY_STUDIES
      : GALLERY_STUDIES.filter((item) => item.category === selectedCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((curr) =>
      curr === null ? null : (curr - 1 + visibleStudies.length) % visibleStudies.length
    );
  }, [visibleStudies.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((curr) => (curr === null ? null : (curr + 1) % visibleStudies.length));
  }, [visibleStudies.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? visibleStudies[lightboxIndex] : null;

  return (
    <section
      id="creative-lens"
      className="relative bg-[#141413] text-[#F6F2E9] py-24 md:py-36 scroll-mt-20"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C2A97D] mb-8 md:mb-10">
            06 / OUR CREATIVE LENS
          </p>
          <h2 className="font-serif font-normal text-[clamp(2.7rem,5.8vw,5rem)] leading-[1.04] tracking-[-0.02em] text-[#F6F2E9] mb-14 md:mb-20">
            Show the whole <span className="italic">experience.</span>
          </h2>
        </Reveal>

        {/* 4 Exact Creative Lens Pillars from Slide 7 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12 mb-20 md:mb-28 pb-16 border-b border-[#F6F2E9]/10">
          {LENS_PILLARS.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.08}>
              <div className="group flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <span className="w-6 h-[1px] bg-[#C2A97D] transition-all duration-400 group-hover:w-12" />
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#C2A97D]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="font-serif text-2xl sm:text-[28px] md:text-[31px] font-normal leading-[1.3] text-[#F6F2E9]">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Visual Studies Gallery with Category Filter & Lightbox */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#BEB7AB]/80 mb-2">
                Editorial Visual Studies
              </p>
              <p className="text-sm font-light text-[#BEB7AB] max-w-md">
                A glimpse into the lighting, textures and atmosphere that guide our creative
                direction. Select any frame to inspect full-screen.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              className="flex flex-wrap items-center gap-2 sm:gap-5 border-b border-[#F6F2E9]/10 pb-2"
              role="tablist"
              aria-label="Filter visual studies"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = selectedCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelectedCategory(tab);
                      setLightboxIndex(null);
                    }}
                    className={`relative pb-2 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                      isSelected ? 'text-[#F6F2E9] font-medium' : 'text-[#BEB7AB]/70 hover:text-[#F6F2E9]'
                    }`}
                  >
                    {tab}
                    {isSelected && (
                      <motion.span
                        layoutId="lens-filter-underline"
                        transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                        className="absolute left-0 right-0 -bottom-[9px] h-[1.5px] bg-[#C2A97D]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {visibleStudies.map((study, index) => (
                <motion.button
                  layout
                  key={study.id}
                  type="button"
                  onClick={() => openLightbox(index)}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                  className="group relative text-left flex flex-col cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C2A97D]"
                >
                  <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#1B1A18]">
                    <img
                      src={study.src}
                      alt={study.alt}
                      className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-[#141413]/0 group-hover:bg-[#141413]/38 transition-colors duration-500 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full border border-[#F6F2E9]/70 bg-[#141413]/50 backdrop-blur-sm flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-400">
                        <Expand className="w-4 h-4 text-[#F6F2E9]" strokeWidth={1.4} />
                      </span>
                    </div>
                  </div>
                  <div className="pt-4 flex items-start justify-between gap-4 border-b border-[#F6F2E9]/8 pb-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#C2A97D] mb-1">
                        {study.category}
                      </p>
                      <h4 className="font-serif text-xl font-normal text-[#F6F2E9] group-hover:text-[#C2A97D] transition-colors">
                        {study.title}
                      </h4>
                    </div>
                    <span className="text-[10px] tracking-[0.2em] text-[#BEB7AB]/60 tabular-nums pt-1">
                      0{index + 1}
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        <SectionFooterBar label="CREATIVE LENS" index="07" tone="dark" />
      </div>

      {/* Full-Screen Accessible Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[80] bg-[#141413]/96 backdrop-blur-md flex flex-col justify-between p-5 sm:p-8 md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between text-[#F6F2E9]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em]">
                <span className="text-[#C2A97D]">{activePhoto.category}</span>
                <span className="text-[#F6F2E9]/30">/</span>
                <span className="tabular-nums text-[#BEB7AB]">
                  0{lightboxIndex + 1} of 0{visibleStudies.length}
                </span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="p-2 border border-[#F6F2E9]/20 hover:border-[#C2A97D] hover:text-[#C2A97D] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.4} />
              </button>
            </div>

            {/* Image Stage */}
            <div
              className="relative flex-1 flex items-center justify-center my-6 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="hidden sm:flex absolute left-0 md:left-4 z-10 w-12 h-12 rounded-full border border-[#F6F2E9]/25 bg-[#141413]/60 text-[#F6F2E9] items-center justify-center hover:border-[#C2A97D] hover:text-[#C2A97D] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.4} />
              </button>

              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="max-h-[72vh] max-w-full object-contain shadow-2xl"
                />
              </AnimatePresence>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="hidden sm:flex absolute right-0 md:right-4 z-10 w-12 h-12 rounded-full border border-[#F6F2E9]/25 bg-[#141413]/60 text-[#F6F2E9] items-center justify-center hover:border-[#C2A97D] hover:text-[#C2A97D] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.4} />
              </button>
            </div>

            {/* Caption & Mobile Controls */}
            <div
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#F6F2E9]/12 pt-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h4 className="font-serif text-2xl sm:text-3xl font-normal text-[#F6F2E9]">
                  {activePhoto.title}
                </h4>
                <p className="text-sm font-light text-[#BEB7AB] mt-1">{activePhoto.note}</p>
              </div>

              <div className="flex sm:hidden items-center gap-3">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="px-4 py-2 border border-[#F6F2E9]/25 text-[11px] uppercase tracking-[0.2em] cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="px-4 py-2 border border-[#F6F2E9]/25 text-[11px] uppercase tracking-[0.2em] cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

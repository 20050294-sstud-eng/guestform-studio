import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND, NAV_ITEMS } from '../data/content';
import { EDITORIAL_EASE } from './MotionPrimitives';

const LIGHT_SECTIONS = new Set(['point-of-view', 'what-we-do', 'the-value', 'partner-with-us']);

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const onLight = scrolled && LIGHT_SECTIONS.has(activeSection);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? onLight
              ? 'bg-[#F6F2E9]/90 text-[#141413] border-b border-[#141413]/10 backdrop-blur-md'
              : 'bg-[#141413]/88 text-[#F6F2E9] border-b border-[#F6F2E9]/10 backdrop-blur-md'
            : 'bg-transparent text-[#F6F2E9] border-b border-transparent'
        }`}
      >
        {/* Scroll progress hairline */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C2A97D]"
        />

        <div className="max-w-[1380px] mx-auto px-6 md:px-10 lg:px-14 h-20 flex items-center justify-between">
          {/* Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group"
            aria-label="GUESTFORM STUDIO Home"
          >
            <span className="w-6 h-[1px] bg-[#C2A97D] transition-all duration-500 group-hover:w-10" />
            <span className="text-[12px] md:text-[13px] font-medium tracking-[0.26em] uppercase">
              {BRAND.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-7" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative py-1 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                    isActive
                      ? onLight
                        ? 'text-[#141413] font-medium'
                        : 'text-[#F6F2E9] font-medium'
                      : onLight
                        ? 'text-[#7E7466] hover:text-[#141413]'
                        : 'text-[#BEB7AB] hover:text-[#F6F2E9]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#C2A97D]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Trigger */}
          <div className="flex items-center gap-5">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className={`hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] border transition-all duration-400 ${
                onLight
                  ? 'border-[#141413]/25 text-[#141413] hover:bg-[#141413] hover:text-[#F6F2E9]'
                  : 'border-[#C2A97D]/60 text-[#F6F2E9] hover:bg-[#C2A97D] hover:text-[#141413] hover:border-[#C2A97D]'
              }`}
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="xl:hidden p-2 -mr-2 cursor-pointer transition-opacity hover:opacity-75"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[70] bg-[#141413] text-[#F6F2E9] flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between border-b border-[#F6F2E9]/10 pb-6">
              <div className="flex items-center gap-3">
                <span className="w-5 h-[1px] bg-[#C2A97D]" />
                <span className="text-[12px] tracking-[0.24em] uppercase font-medium">
                  {BRAND.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 -mr-2 text-[#F6F2E9] hover:text-[#C2A97D] transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="py-10 flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + idx * 0.04, duration: 0.45, ease: EDITORIAL_EASE }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className="group flex items-baseline gap-5 py-3 border-b border-[#F6F2E9]/8"
                >
                  <span className="text-[11px] tracking-[0.2em] text-[#C2A97D] tabular-nums">
                    {item.index}
                  </span>
                  <span className="font-serif text-3xl sm:text-4xl font-normal text-[#F6F2E9] group-hover:text-[#C2A97D] transition-colors">
                    {item.label}
                  </span>
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.45, ease: EDITORIAL_EASE }}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                className="group flex items-baseline gap-5 py-3"
              >
                <span className="text-[11px] tracking-[0.2em] text-[#C2A97D] tabular-nums">08</span>
                <span className="font-serif text-3xl sm:text-4xl font-normal text-[#C2A97D] group-hover:text-[#F6F2E9] transition-colors">
                  Contact
                </span>
              </motion.a>
            </nav>

            <div className="pt-6 border-t border-[#F6F2E9]/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[12px] text-[#BEB7AB]">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C2A97D]">
                  Let&apos;s Create Together
                </p>
                <p>
                  <a href={BRAND.phoneHref} className="hover:text-[#F6F2E9] transition-colors">
                    {BRAND.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a href={BRAND.emailHref} className="hover:text-[#F6F2E9] transition-colors">
                    {BRAND.email}
                  </a>
                </p>
              </div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#BEB7AB]/70">
                {BRAND.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

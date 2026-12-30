import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/content';
import { EDITORIAL_EASE } from './MotionPrimitives';

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > Math.min(window.innerHeight * 0.65, 520));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={BRAND.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with GUESTFORM STUDIO on WhatsApp"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          whileHover={{ y: -2 }}
          className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 group flex items-center gap-2.5 pl-4 pr-5 py-3 rounded-full bg-[#C2A97D] text-[#141413] border border-[#141413]/15 shadow-[0_14px_34px_rgba(0,0,0,0.32)] hover:bg-[#F6F2E9] hover:text-[#141413] hover:border-[#C2A97D] transition-all duration-300"
        >
          <MessageCircle className="w-4 h-4 text-[#141413] shrink-0" strokeWidth={1.7} />
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-semibold">
            WhatsApp
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}

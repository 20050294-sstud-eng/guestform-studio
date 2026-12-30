import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  y?: number;
}

export function Reveal({ children, delay = 0, y = 26, className = '', ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface RuleProps {
  className?: string;
  delay?: number;
  colorClass?: string;
}

export function GoldRule({ className = 'w-16', delay = 0.1, colorClass = 'bg-[#C2A97D]' }: RuleProps) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.9, delay, ease: EDITORIAL_EASE }}
      style={{ originX: 0 }}
      className={`h-[1.5px] ${colorClass} ${className}`}
    />
  );
}

interface SectionFooterBarProps {
  label: string;
  index: string;
  tone: 'dark' | 'light';
}

export function SectionFooterBar({ label, index, tone }: SectionFooterBarProps) {
  const textClass = tone === 'dark' ? 'text-[#BEB7AB]/70' : 'text-[#7E7466]/85';
  const borderClass = tone === 'dark' ? 'border-[#F6F2E9]/10' : 'border-[#141413]/10';

  return (
    <div
      className={`mt-20 md:mt-28 pt-6 border-t ${borderClass} flex items-center justify-between text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-medium ${textClass}`}
    >
      <div className="flex items-center gap-3">
        <span>GUESTFORM STUDIO</span>
        <span className="text-[#C2A97D]">/</span>
        <span>{label}</span>
      </div>
      <span className="tabular-nums">{index}</span>
    </div>
  );
}

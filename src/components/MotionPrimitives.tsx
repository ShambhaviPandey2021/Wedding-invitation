import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Slender antique-gold scroll progress hairline pinned beneath the sticky nav bar.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="h-[2px] w-full origin-left bg-gradient-to-r from-gold-light via-gold to-ink/80"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

/**
 * Smooth compositor-only reveal for sections, headings, and editorial blocks.
 */
export function FloralSectionReveal({
  children,
  delay = 0,
  className = '',
  y = 26,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-linked vertical parallax artwork frame for wedding ceremony illustrations.
 */
export function ParallaxArtFrame({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="w-full h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Seamless dual-track editorial marquee ribbon separating the story and celebrations.
 */
export function MarqueeRibbon({ items }: { items: string[] }) {
  const renderTrack = (keyPrefix: string) => (
    <div className="flex items-center gap-8 pr-8 shrink-0">
      {items.map((text, idx) => (
        <React.Fragment key={`${keyPrefix}-${idx}`}>
          <span className="font-mono text-[11px] tracking-[0.16em] text-soft whitespace-nowrap">
            {text}
          </span>
          <span className="text-gold text-xs" aria-hidden="true">
            ◇
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div
      className="relative overflow-hidden border-y border-line bg-cream/60 py-3.5 select-none"
      aria-label="Wedding celebration highlights"
    >
      <div className="flex w-max animate-marquee">
        {renderTrack('a')}
        {renderTrack('b')}
      </div>
    </div>
  );
}

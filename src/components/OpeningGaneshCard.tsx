import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Play } from 'lucide-react';
import { ART } from '../data/weddingData';
import {
  BrassDiya,
  CornerLotusFlourish,
  FloatingPetals,
  HangingLatkan,
  LotusDivider,
  OpeningSideVine,
  SacredMandala,
  ToranGarland,
} from './WeddingMotifs';

export function OpeningGaneshCard({
  onEnter,
  onWatchVideo,
}: {
  onEnter: () => void;
  onWatchVideo: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const ganeshY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const mandalaScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  return (
    <section
      ref={sectionRef}
      id="blessing"
      data-testid="ganesh-opening-card"
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center paper-grain border-b border-line overflow-hidden px-4 py-14 sm:px-8 sm:py-16"
    >
      {/* Draped top mango-leaf & marigold wedding toran */}
      <div className="absolute inset-x-0 top-0 z-20">
        <ToranGarland />
      </div>

      {/* Tasteful drifting rose & marigold petals */}
      <FloatingPetals count={12} />

      {/* Double-hairline stationery frame with fine-line lotus corner flourishes */}
      <div
        className="pointer-events-none absolute inset-2 sm:inset-5 md:inset-6 border border-line/90 z-10"
        aria-hidden="true"
      >
        <div className="absolute inset-[5px] sm:inset-[6px] border border-gold/30" />
        <CornerLotusFlourish position="tl" className="absolute -top-px -left-px w-9 h-9 sm:w-14 sm:h-14" />
        <CornerLotusFlourish position="tr" className="absolute -top-px -right-px w-9 h-9 sm:w-14 sm:h-14" />
        <CornerLotusFlourish position="bl" className="absolute -bottom-px -left-px w-9 h-9 sm:w-14 sm:h-14" />
        <CornerLotusFlourish position="br" className="absolute -bottom-px -right-px w-9 h-9 sm:w-14 sm:h-14" />
      </div>

      {/* Symmetrical hanging wedding bell & jasmine latkans on upper sides */}
      <div className="hidden sm:block absolute top-10 md:top-12 left-7 md:left-14 z-10">
        <HangingLatkan side="left" length="tall" />
      </div>
      <div className="hidden sm:block absolute top-10 md:top-12 right-7 md:right-14 z-10">
        <HangingLatkan side="right" length="tall" />
      </div>

      {/* Clean symmetrical botanical marriage vines framing left & right edges */}
      <div className="hidden lg:flex items-center absolute left-10 xl:left-20 inset-y-24 z-10 opacity-85">
        <OpeningSideVine side="left" />
      </div>
      <div className="hidden lg:flex items-center absolute right-10 xl:right-20 inset-y-24 z-10 opacity-85">
        <OpeningSideVine side="right" />
      </div>

      {/* Central Ceremonial Altar Composition */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-2xl w-full pt-8 sm:pt-10">
        {/* Sacred Invocation Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-2 mb-3 sm:mb-4"
        >
          <span className="font-mono text-[11px] tracking-[0.2em] text-gold-text">
            ॥ श्री गणेशाय नमः ॥
          </span>
          <p className="font-mono text-[10px] tracking-[0.18em] text-soft">
            Shree Ganeshaya Namah
            <span className="mx-2 text-gold" aria-hidden="true">
              ·
            </span>
            Gorakhpur
          </p>
        </motion.div>

        {/* Sacred Mandala + Watercolor Lord Ganesha + Twin Glowing Diyas */}
        <div className="relative flex items-center justify-center w-[264px] h-[256px] min-[390px]:w-[310px] min-[390px]:h-[296px] sm:w-[400px] sm:h-[360px] md:w-[460px] md:h-[395px] my-1">
          {/* Counter-rotating fine-line mandala halo */}
          <motion.div
            style={{ scale: mandalaScale }}
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.35, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <SacredMandala className="w-[252px] h-[252px] min-[390px]:w-[298px] min-[390px]:h-[298px] sm:w-[375px] sm:h-[375px] md:w-[420px] md:h-[420px]" />
          </motion.div>

          {/* Left flickering brass diya */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -left-5 min-[390px]:-left-3 sm:left-0 md:-left-6 bottom-5 sm:bottom-10 scale-[0.58] min-[390px]:scale-[0.72] sm:scale-[0.88] md:scale-100"
          >
            <BrassDiya />
          </motion.div>

          {/* Bespoke Watercolor Lord Ganesha Artwork */}
          <motion.div
            style={{ y: ganeshY }}
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.25, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-[200px] h-[200px] min-[390px]:w-[238px] min-[390px]:h-[238px] sm:w-[295px] sm:h-[295px] md:w-[335px] md:h-[335px]"
          >
            <img
              src={ART.ganesh}
              alt="Watercolor illustration of Lord Ganesha seated on a lotus blossom"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain watercolor-blend img-crisp animate-ganesh-breathe drop-shadow-[0_18px_28px_rgba(80,32,44,0.12)]"
            />
          </motion.div>

          {/* Right flickering brass diya */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -right-5 min-[390px]:-right-3 sm:right-0 md:-right-6 bottom-5 sm:bottom-10 scale-[0.58] min-[390px]:scale-[0.72] sm:scale-[0.88] md:scale-100"
          >
            <BrassDiya flip />
          </motion.div>
        </div>

        {/* Mantra + Couple Preview + Enter Button */}
        <motion.div
          style={{ y: copyY }}
          className="flex flex-col items-center gap-4 mt-1 sm:mt-2"
        >
          <motion.div
            initial={{ opacity: 0, scaleX: 0.7 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <LotusDivider />
          </motion.div>

          <motion.blockquote
            data-testid="opening-mantra"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="font-display italic text-[13.5px] min-[390px]:text-[15px] sm:text-[18px] md:text-[20px] leading-[1.7] sm:leading-[1.75] text-soft max-w-lg px-2 m-0"
          >
            Vakra-Tunndda Maha-Kaaya Suurya-Kotti Samaprabha |
            <br />
            Nirvighnam Kuru Me Deva Sarva-Kaaryessu Sarvadaa ||
          </motion.blockquote>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.88, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-1 pt-1"
          >
            <p className="font-display text-lg min-[390px]:text-xl sm:text-2xl text-ink tracking-tight">
              Shambhavi <span className="italic text-gold-text">&amp;</span> Mayank
            </p>
            <p className="font-mono text-[9.5px] sm:text-[10px] tracking-[0.14em] sm:tracking-[0.16em] text-soft tabular-nums">
              27–30 January 2027
              <span className="mx-2 text-gold" aria-hidden="true">
                ·
              </span>
              #FromUsToAlways
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.04, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            <motion.button
              type="button"
              onClick={onEnter}
              data-testid="enter-invitation-button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 bg-ink text-paper px-5 sm:px-7 py-3 sm:py-3.5 font-mono text-[10.5px] sm:text-[11px] tracking-[0.12em] hover:bg-ink-deep transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] shadow-[0_10px_24px_rgba(80,32,44,0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <span>Open Invitation</span>
              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              >
                <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.6} />
              </motion.span>
            </motion.button>

            <motion.button
              type="button"
              onClick={onWatchVideo}
              data-testid="opening-watch-video-button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 border border-gold bg-cream/90 text-ink px-5 sm:px-6 py-3 sm:py-3.5 font-mono text-[10.5px] sm:text-[11px] tracking-[0.12em] hover:bg-sand transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <Play className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span>Watch Video</span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

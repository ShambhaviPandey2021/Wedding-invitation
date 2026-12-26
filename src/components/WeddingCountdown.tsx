import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const WEDDING_TARGET_MS = new Date('2027-01-29T20:00:00+05:30').getTime();

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  hasPassed: boolean;
}

function computeCountdown(): CountdownState {
  const now = Date.now();
  const diff = WEDDING_TARGET_MS - now;
  const hasPassed = diff <= 0;
  const absDiff = Math.abs(diff);

  const days = Math.floor(absDiff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((absDiff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((absDiff / (1000 * 60)) % 60);
  const seconds = Math.floor((absDiff / 1000) % 60);

  return { days, hours, minutes, seconds, hasPassed };
}

/**
 * Refined hairline live countdown timer for the closing "From Us to Always" section.
 * Uses tabular numerals and unboxed typography over the royal maroon footer.
 */
export function WeddingCountdown() {
  const [time, setTime] = useState<CountdownState>(computeCountdown);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(computeCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: String(time.days).padStart(2, '0') },
    { label: 'Hours', value: String(time.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(time.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(time.seconds).padStart(2, '0') },
  ];

  return (
    <div
      data-testid="wedding-countdown"
      className="mt-10 pt-8 pb-8 border-y border-gold-light/25 max-w-lg mx-auto"
    >
      <p className="font-mono text-[10px] tracking-[0.2em] text-gold-light/90 mb-5">
        {time.hasPassed
          ? 'CELEBRATING FOREVER FOR'
          : 'COUNTING DOWN TO OUR FOREVER'}
      </p>

      <div className="grid grid-cols-4 gap-1.5 sm:gap-4 items-center">
        {units.map((unit, idx) => (
          <div
            key={unit.label}
            className={`flex flex-col items-center px-0.5 ${
              idx < units.length - 1 ? 'border-r border-gold-light/20' : ''
            }`}
          >
            <motion.span
              key={`${unit.label}-${unit.value}`}
              initial={{ opacity: 0.72, y: -2 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-2xl sm:text-4xl md:text-[42px] font-normal tabular-nums leading-none text-paper"
            >
              {unit.value}
            </motion.span>
            <span className="font-mono text-[8px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.16em] text-gold-light/80 mt-2">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

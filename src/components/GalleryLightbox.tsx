import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  zoomed?: boolean;
  objectPos?: string;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onNavigate((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onClose, onNavigate]);

  const item = activeIndex !== null ? items[activeIndex] : null;

  return (
    <AnimatePresence>
      {item && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-ink-deep/88 backdrop-blur-sm flex items-center justify-center p-3 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-paper border border-gold/50 p-4 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery preview"
              className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 w-10 h-10 flex items-center justify-center text-ink hover:bg-sand transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.6} />
            </button>

            <div className="aspect-[4/3] w-full bg-cream border border-line flex items-center justify-center overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className={
                  item.zoomed
                    ? 'w-full h-full object-cover scale-[1.22] object-center img-crisp'
                    : `w-full h-full object-contain watercolor-blend p-2 sm:p-3 img-crisp ${
                        item.objectPos ?? 'object-center'
                      }`
                }
              />
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-gold-text">
                  {item.subtitle}
                </p>
                <h3 className="font-display text-2xl text-ink font-normal mt-0.5">
                  {item.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate((activeIndex - 1 + items.length) % items.length)
                  }
                  aria-label="Previous moment"
                  className="w-10 h-10 border border-line bg-cream flex items-center justify-center text-ink hover:border-ink transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-mono text-[11px] tabular-nums text-soft px-1.5">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate((activeIndex + 1) % items.length)}
                  aria-label="Next moment"
                  className="w-10 h-10 border border-line bg-cream flex items-center justify-center text-ink hover:border-ink transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

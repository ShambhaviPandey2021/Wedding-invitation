import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus, Plus } from 'lucide-react';
import { ART, WEDDING_EVENTS } from '../data/weddingData';
import { FloatingPetals, LotusDivider } from './WeddingMotifs';

interface RsvpRecord {
  name: string;
  attending: 'yes' | 'no';
  guests: number;
  events: string[];
  note: string;
  submittedAt: string;
}

const STORAGE_KEY = 'shambhavi_mayank_rsvp_v1';

export function RsvpSection() {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guests, setGuests] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>([
    'tilak',
    'sangeet',
    'haldi',
    'wedding',
    'vidai',
  ]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [savedRecord, setSavedRecord] = useState<RsvpRecord | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as RsvpRecord;
        if (parsed && parsed.name) {
          setSavedRecord(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please share your name so we can reserve your seat.');
      return;
    }
    if (attending === 'yes' && selectedEvents.length === 0) {
      setError('Please select at least one celebration you plan to join.');
      return;
    }

    setError('');
    const record: RsvpRecord = {
      name: trimmed,
      attending,
      guests: attending === 'yes' ? guests : 0,
      events: attending === 'yes' ? selectedEvents : [],
      note: note.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage write errors
    }

    setSavedRecord(record);
    setShowCelebration(true);
    window.setTimeout(() => setShowCelebration(false), 5000);
  };

  const handleEdit = () => {
    if (savedRecord) {
      setName(savedRecord.name);
      setAttending(savedRecord.attending);
      setGuests(savedRecord.guests || 1);
      setSelectedEvents(
        savedRecord.events.length > 0 ? savedRecord.events : ['wedding']
      );
      setNote(savedRecord.note);
    }
    setSavedRecord(null);
  };

  return (
    <section
      id="rsvp"
      data-testid="rsvp-section"
      className="relative overflow-hidden bg-blush/70 border-t border-line py-24 sm:py-32 px-5 sm:px-10"
    >
      {showCelebration && <FloatingPetals count={18} />}

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <span className="font-mono text-[10px] tracking-[0.18em] text-soft">
          A SEAT WITH YOUR NAME ON IT
        </span>
        <h2 className="font-display text-4xl sm:text-5xl md:text-[58px] font-normal tracking-[-0.03em] leading-[1.08] text-ink mt-4 mb-5">
          Be part of our <em className="italic">forever</em>
        </h2>
        <p className="font-serif text-[16px] leading-[1.75] text-soft max-w-lg mx-auto">
          Our celebrations wouldn&apos;t be the same without you. Please let us
          know if we can save a seat for you in Gorakhpur.
        </p>

        <LotusDivider className="my-8" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mt-10 text-left">
          {/* Interactive RSVP Form / Confirmation Card */}
          <div className="lg:col-span-7 bg-paper border border-line p-6 sm:p-10 shadow-[0_18px_40px_rgba(80,32,44,0.06)]">
            <AnimatePresence mode="wait">
              {savedRecord ? (
                <motion.div
                  key="rsvp-confirmed"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center py-6 space-y-5"
                >
                  <div className="mx-auto w-12 h-12 rounded-full border border-gold flex items-center justify-center text-ink bg-cream">
                    <Check className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                  <div className="space-y-2">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-gold-text">
                      RSVP RECEIVED · {savedRecord.submittedAt}
                    </p>
                    <h3 className="font-display text-3xl text-ink font-normal">
                      Thank you, {savedRecord.name}
                    </h3>
                    <p className="font-serif text-[15px] text-soft leading-[1.75] max-w-md mx-auto">
                      {savedRecord.attending === 'yes'
                        ? `We cannot wait to celebrate with you and your party of ${savedRecord.guests} at Green Lawn, Gorakhpur.`
                        : 'We will truly miss having you there, and we carry your blessings warmly in our hearts.'}
                    </p>
                  </div>

                  {savedRecord.attending === 'yes' &&
                    savedRecord.events.length > 0 && (
                      <div className="border-t border-b border-line py-4 text-xs font-mono text-soft tracking-[0.08em]">
                        {savedRecord.events
                          .map(
                            (id) =>
                              WEDDING_EVENTS.find((ev) => ev.id === id)?.type ??
                              id
                          )
                          .join('  ·  ')}
                      </div>
                    )}

                  {savedRecord.note && (
                    <p className="font-display italic text-[16px] text-ink/85">
                      “{savedRecord.note}”
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleEdit}
                    className="inline-flex items-center justify-center font-mono text-[11px] tracking-[0.12em] text-ink border-b border-gold pb-1 hover:text-gold-text transition-colors cursor-pointer"
                  >
                    Update response
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="rsvp-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45 }}
                  className="space-y-6"
                  noValidate
                >
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block font-mono text-[10px] tracking-[0.14em] text-soft mb-2"
                    >
                      YOUR NAME
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Full name or family name"
                      className="w-full bg-cream border border-line px-4 py-3 text-[15px] font-serif text-ink placeholder:text-soft/60 focus:outline-none focus:border-ink transition-colors"
                    />
                  </div>

                  {/* Attending Segmented Control */}
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.14em] text-soft mb-2">
                      WILL YOU JOIN US?
                    </span>
                    <div className="grid grid-cols-2 border border-line bg-cream">
                      <button
                        type="button"
                        onClick={() => setAttending('yes')}
                        className={`py-3 px-4 font-mono text-[11px] tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap ${
                          attending === 'yes'
                            ? 'bg-ink text-paper'
                            : 'text-ink hover:bg-sand/60'
                        }`}
                      >
                        Joyfully Attending
                      </button>
                      <button
                        type="button"
                        onClick={() => setAttending('no')}
                        className={`py-3 px-4 font-mono text-[11px] tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap border-l border-line ${
                          attending === 'no'
                            ? 'bg-ink text-paper'
                            : 'text-ink hover:bg-sand/60'
                        }`}
                      >
                        Sending Blessings
                      </button>
                    </div>
                  </div>

                  {attending === 'yes' && (
                    <>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-y border-line py-4">
                        <span className="font-mono text-[10px] tracking-[0.14em] text-soft">
                          NUMBER OF GUESTS
                        </span>
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.max(1, g - 1))}
                            aria-label="Decrease guests"
                            className="w-9 h-9 border border-line bg-cream flex items-center justify-center text-ink hover:border-ink transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-display text-2xl tabular-nums w-8 text-center text-ink">
                            {guests}
                          </span>
                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.min(10, g + 1))}
                            aria-label="Increase guests"
                            className="w-9 h-9 border border-line bg-cream flex items-center justify-center text-ink hover:border-ink transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div>
                        <span className="block font-mono text-[10px] tracking-[0.14em] text-soft mb-2.5">
                          CELEBRATIONS ATTENDING
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {WEDDING_EVENTS.map((ev) => {
                            const active = selectedEvents.includes(ev.id);
                            return (
                              <button
                                key={ev.id}
                                type="button"
                                onClick={() => toggleEvent(ev.id)}
                                className={`px-3.5 py-2 font-mono text-[11px] tracking-[0.06em] border transition-colors cursor-pointer whitespace-nowrap ${
                                  active
                                    ? 'bg-ink text-paper border-ink'
                                    : 'bg-cream text-soft border-line hover:border-gold hover:text-ink'
                                }`}
                              >
                                {ev.type}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <label
                      htmlFor="rsvp-note"
                      className="block font-mono text-[10px] tracking-[0.14em] text-soft mb-2"
                    >
                      BLESSINGS OR NOTE (OPTIONAL)
                    </label>
                    <textarea
                      id="rsvp-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Write a warm wish for Shambhavi & Mayank..."
                      className="w-full bg-cream border border-line px-4 py-3 text-[15px] font-serif text-ink placeholder:text-soft/60 focus:outline-none focus:border-ink transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-[13px] font-serif text-ink-deep border-b border-ink/30 pb-1"
                    >
                      {error}
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full bg-ink text-paper py-3.5 px-6 font-mono text-[11px] tracking-[0.14em] hover:bg-ink-deep transition-colors cursor-pointer"
                  >
                    Send RSVP
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Watercolor Couple Portrait Vignette */}
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="w-60 sm:w-72 aspect-[3/4] relative"
            >
              <img
                src={ART.hero}
                alt="Shambhavi and Mayank wedding watercolor illustration"
                referrerPolicy="no-referrer"
                data-testid="rsvp-image"
                className="w-full h-full object-contain watercolor-blend animate-ganesh-breathe"
              />
            </motion.div>
            <p className="font-serif text-[15px] text-soft leading-[1.7] mt-4">
              With love and open hearts,
              <br />
              <strong className="font-display font-normal text-xl text-ink">
                Shambhavi &amp; Mayank
              </strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

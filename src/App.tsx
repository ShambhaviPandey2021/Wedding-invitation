import React, { useEffect, useRef, useState } from 'react';
import {
  MotionConfig,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import {
  ART,
  BRIDE_FAMILY,
  GALLERY_MOMENTS,
  GROOM_FAMILY,
  STORY_CHAPTERS,
  VENUE_DETAILS,
  WEDDING_EVENTS,
} from './data/weddingData';
import { OpeningGaneshCard } from './components/OpeningGaneshCard';
import {
  CornerLotusFlourish,
  FloatingPetals,
  HangingLatkan,
  LotusDivider,
  MarriageSideBorders,
} from './components/WeddingMotifs';
import {
  FloralSectionReveal,
  MarqueeRibbon,
  ParallaxArtFrame,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import { RsvpSection } from './components/RsvpSection';
import { GalleryLightbox } from './components/GalleryLightbox';
import { WeddingCountdown } from './components/WeddingCountdown';
import { WeddingVideoPlayer } from './components/WeddingVideoPlayer';
import { FloatingMusicControl } from './components/FloatingMusicControl';
import {
  MarriageTrackId,
  weddingMusic,
} from './audio/weddingMusicEngine';

export default function App() {
  const heroRef = useRef<HTMLElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicMuted, setMusicMuted] = useState(false);
  const [activeTrack, setActiveTrack] = useState<MarriageTrackId>('uploadedMix');
  const [customTrackName, setCustomTrackName] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      weddingMusic.dispose();
    };
  }, []);

  const handleToggleMusic = () => {
    if (musicPlaying) {
      weddingMusic.pause();
      setMusicPlaying(false);
    } else {
      weddingMusic.play(activeTrack);
      weddingMusic.setMuted(musicMuted);
      setMusicPlaying(true);
    }
  };

  const handleToggleMute = () => {
    setMusicMuted((prev) => {
      const next = !prev;
      weddingMusic.setMuted(next);
      return next;
    });
  };

  const handleSelectTrack = (track: MarriageTrackId) => {
    setActiveTrack(track);
    weddingMusic.setTrack(track);
    weddingMusic.play(track);
    weddingMusic.setMuted(musicMuted);
    setMusicPlaying(true);
  };

  const handleUploadAudio = (file: File) => {
    const label = weddingMusic.setCustomAudioFile(file);
    setCustomTrackName(label);
    setActiveTrack('custom');
    weddingMusic.setMuted(musicMuted);
    setMusicPlaying(true);
  };

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroPortraitY = useTransform(heroScroll, [0, 1], [0, 68]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-paper text-ink relative selection:bg-blush selection:text-ink">
        {/* PAGE 1: Richly Illustrated & Animated Ganesh Blessing Opening Card */}
        <OpeningGaneshCard
          onEnter={() => scrollToSection('top')}
          onWatchVideo={() => setVideoOpen(true)}
        />

        {/* Clean 3-Zone Sticky Top Navigation Bar with Gold Scroll Progress Line */}
        <header
          data-testid="site-navigation"
          className="sticky top-0 z-40 bg-paper/92 backdrop-blur-md border-b border-line"
        >
          <div className="h-[70px] px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-8 max-w-[1440px] mx-auto">
            {/* Zone 1: Single text element wordmark */}
            <a
              href="#top"
              data-testid="home-link"
              className="font-display text-lg tracking-tight text-ink whitespace-nowrap shrink-0"
            >
              S <span className="italic text-gold-text">&amp;</span> M
            </a>

            {/* Zone 2: 4 clean single-line text nav links */}
            <nav className="hidden md:flex items-center gap-7 font-mono text-[11px] tracking-[0.06em] text-soft">
              <a
                href="#story"
                data-testid="story-nav-link"
                className="hover:text-ink transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-gold hover:after:w-full after:transition-all after:duration-300"
              >
                Our story
              </a>
              <a
                href="#celebrations"
                data-testid="celebrations-nav-link"
                className="hover:text-ink transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-gold hover:after:w-full after:transition-all after:duration-300"
              >
                Celebrations
              </a>
              <a
                href="#venue"
                data-testid="venue-nav-link"
                className="hover:text-ink transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-gold hover:after:w-full after:transition-all after:duration-300"
              >
                The venue
              </a>
              <a
                href="#moments"
                data-testid="moments-nav-link"
                className="hover:text-ink transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-gold hover:after:w-full after:transition-all after:duration-300"
              >
                Little moments
              </a>
            </nav>

            {/* Zone 3: 1 primary action */}
            <div className="shrink-0">
              <a
                href="#rsvp"
                data-testid="rsvp-nav-link"
                className="inline-flex items-center gap-1.5 border border-line bg-cream px-4 py-2 font-mono text-[11px] tracking-[0.08em] text-ink hover:bg-ink hover:text-paper hover:border-ink transition-colors whitespace-nowrap shrink-0"
              >
                <span>RSVP</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </a>
            </div>
          </div>
          <ScrollProgressBar />
        </header>

        <main data-testid="wedding-invitation-page" className="relative z-10">
          {/* Clean, airy symmetrical marriage motif rails on desktop outer margins */}
          <MarriageSideBorders />

          {/* HERO INVITATION SECTION */}
          <section
            id="top"
            ref={heroRef}
            data-testid="hero-section"
            className="relative px-4 sm:px-8 lg:px-14 pt-6 pb-8 md:pt-8 md:pb-12 max-w-[1320px] mx-auto"
          >
            <div className="relative border border-line bg-paper overflow-hidden min-h-[700px] lg:min-h-[760px] flex flex-col items-center justify-between px-6 sm:px-12 py-12 sm:py-16">
              {/* Inner hairline & corner lotus flourishes */}
              <div
                className="pointer-events-none absolute inset-[7px] border border-gold/25"
                aria-hidden="true"
              />
              <CornerLotusFlourish
                position="tl"
                className="absolute top-0 left-0 w-10 h-10 sm:w-12 sm:h-12"
              />
              <CornerLotusFlourish
                position="tr"
                className="absolute top-0 right-0 w-10 h-10 sm:w-12 sm:h-12"
              />
              <CornerLotusFlourish
                position="bl"
                className="absolute bottom-0 left-0 w-10 h-10 sm:w-12 sm:h-12"
              />
              <CornerLotusFlourish
                position="br"
                className="absolute bottom-0 right-0 w-10 h-10 sm:w-12 sm:h-12"
              />

              {/* Subtle matching hanging latkans on desktop hero corners */}
              <div className="hidden md:block absolute top-0 left-10 lg:left-16 opacity-80">
                <HangingLatkan side="left" length="medium" />
              </div>
              <div className="hidden md:block absolute top-0 right-10 lg:right-16 opacity-80">
                <HangingLatkan side="right" length="medium" />
              </div>

              {/* Sparse soft drifting petals */}
              <FloatingPetals count={6} />

              {/* Top Couple Title Lockup */}
              <FloralSectionReveal className="relative z-10 text-center max-w-2xl mx-auto">
                <span className="font-mono text-[10px] tracking-[0.2em] text-soft">
                  TOGETHER WITH OUR FAMILIES
                </span>
                <h1 className="font-display text-[clamp(2.2rem,6.4vw,5.4rem)] font-normal tracking-[-0.04em] leading-[0.98] text-ink mt-3 mb-3">
                  Shambhavi{' '}
                  <em className="italic text-gold-text font-normal">&amp;</em>{' '}
                  Mayank
                </h1>
                <p className="font-mono text-[9.5px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.16em] text-soft">
                  Shambhavi Pandey
                  <span className="mx-2 text-gold" aria-hidden="true">
                    ·
                  </span>
                  Mayank Tripathi
                </p>
              </FloralSectionReveal>

              {/* Balanced 3-Column Editorial Stage: Date | Watercolor Portrait | Romantic Note */}
              <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-8 my-5 lg:my-2">
                {/* Left: Wedding Date */}
                <FloralSectionReveal
                  delay={0.1}
                  className="lg:col-span-3 text-center order-2 lg:order-1 space-y-2.5"
                >
                  <span className="font-mono text-[10px] tracking-[0.16em] text-soft block">
                    THE WEDDING CELEBRATION
                  </span>
                  <p className="font-display text-[21px] sm:text-[25px] text-ink leading-[1.35] tabular-nums">
                    29 <em className="italic">January</em> 2027
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.12em] text-soft">
                    Gorakhpur, Uttar Pradesh
                  </p>
                </FloralSectionReveal>

                {/* Center: Bespoke Watercolor Couple Portrait with gentle scroll parallax */}
                <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
                  <motion.div
                    style={{ y: heroPortraitY }}
                    initial={{ opacity: 0, scale: 0.94 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-[224px] min-[390px]:w-[260px] sm:w-[320px] lg:w-[360px] aspect-[3/4] will-change-transform"
                  >
                    <div
                      className="absolute inset-4 rounded-full -z-10 opacity-45"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(232,214,207,0.75) 0%, rgba(247,241,233,0) 70%)',
                      }}
                      aria-hidden="true"
                    />
                    <img
                      src={ART.hero}
                      alt="Watercolor wedding portrait of Shambhavi Pandey and Mayank Tripathi"
                      data-testid="hero-image"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain watercolor-blend img-crisp"
                    />
                  </motion.div>
                </div>

                {/* Right: Poetic Note */}
                <FloralSectionReveal
                  delay={0.18}
                  className="lg:col-span-3 text-center order-3 hidden sm:block space-y-2.5"
                >
                  <span
                    className="text-gold text-sm tracking-[0.3em] block"
                    aria-hidden="true"
                  >
                    — ◇ —
                  </span>
                  <p className="font-display text-[19px] sm:text-[21px] text-ink leading-[1.5]">
                    Two families,
                    <br />
                    countless conversations,
                    <br />
                    <em className="italic">one forever.</em>
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.12em] text-soft">
                    #FromUsToAlways
                  </p>
                </FloralSectionReveal>
              </div>

              {/* Bottom Hero Actions */}
              <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                <motion.a
                  href="#story"
                  data-testid="open-invitation-button"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 bg-ink text-paper px-5 sm:px-6 py-3 font-mono text-[10.5px] sm:text-[11px] tracking-[0.12em] hover:bg-ink-deep transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>Read Our Story</span>
                  <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.6} />
                </motion.a>
                <motion.button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  data-testid="hero-watch-video-button"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 border border-gold bg-cream text-ink px-5 sm:px-6 py-3 font-mono text-[10.5px] sm:text-[11px] tracking-[0.12em] hover:bg-sand transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <Play className="w-3.5 h-3.5" strokeWidth={1.8} />
                  <span>Watch Video</span>
                </motion.button>
              </div>
            </div>
          </section>

          {/* OUR STORY SECTION */}
          <section
            id="story"
            data-testid="story-section"
            className="py-24 sm:py-32 px-5 sm:px-10 max-w-4xl mx-auto text-center"
          >
            <FloralSectionReveal>
              <span className="font-mono text-[10px] tracking-[0.18em] text-soft">
                AN ARRANGED INTRODUCTION · A CHOSEN LOVE
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-[58px] font-normal tracking-[-0.03em] leading-[1.08] text-ink mt-4 mb-6">
                From a June Hello to <em className="italic">Forever</em>
              </h2>
              <div className="space-y-4 font-serif text-[16px] sm:text-[17px] leading-[1.85] text-soft max-w-xl mx-auto">
                <p>
                  We met because our families thought we might be right for each
                  other.
                </p>
                <p>
                  Then came the calls, the conversations, the little moments
                  that slowly turned <em className="italic text-ink">“maybe”</em>{' '}
                  into <em className="italic text-ink">“us.”</em>
                </p>
                <p>
                  From a June introduction to forever on 29 January — this is
                  our arranged love story.
                </p>
              </div>
            </FloralSectionReveal>

            <LotusDivider className="mt-14 mb-12" />

            {/* 4-Chapter Hairline Timeline Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-line text-left">
              {STORY_CHAPTERS.map((chapter, idx) => (
                <FloralSectionReveal
                  key={chapter.index}
                  delay={idx * 0.08}
                  className={`p-6 sm:p-7 ${
                    idx < 3 ? 'sm:border-r border-line' : ''
                  } ${idx === 1 ? 'sm:border-r-0 lg:border-r' : ''} ${
                    idx >= 2 ? 'border-t lg:border-t-0 border-line' : ''
                  } ${idx === 1 ? 'border-t sm:border-t-0 border-line' : ''}`}
                >
                  <span className="font-mono text-[11px] tabular-nums text-gold-text">
                    {chapter.index} · {chapter.month}
                  </span>
                  <h3 className="font-display text-xl text-ink font-normal mt-6 mb-2">
                    {chapter.title}
                  </h3>
                  <p className="font-serif text-[14px] leading-[1.65] text-soft">
                    {chapter.caption}
                  </p>
                </FloralSectionReveal>
              ))}
            </div>
          </section>

          {/* Animated Editorial Marquee Divider */}
          <MarqueeRibbon
            items={[
              'Tilak · 27 Jan',
              'Sangeet · 28 Jan',
              'Haldi · 29 Jan',
              'Wedding · 29 Jan',
              'Vidai · 30 Jan',
              'Gorakhpur, Uttar Pradesh',
              '#FromUsToAlways',
            ]}
          />

          {/* CELEBRATIONS SECTION */}
          <section
            id="celebrations"
            data-testid="celebrations-section"
            className="py-24 sm:py-32 px-5 sm:px-10 max-w-[1160px] mx-auto"
          >
            <FloralSectionReveal className="text-center max-w-xl mx-auto mb-16 sm:mb-24">
              <span className="font-mono text-[10px] tracking-[0.18em] text-soft">
                COME FOR THE LOVE · STAY FOR THE LAUGHTER
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-[58px] font-normal tracking-[-0.03em] leading-[1.08] text-ink mt-4 mb-5">
                Let the celebrations begin
              </h2>
              <p className="font-serif text-[16px] leading-[1.75] text-soft">
                We can&apos;t wait to celebrate every little moment with you.
              </p>
            </FloralSectionReveal>

            <div className="space-y-20 sm:space-y-28">
              {WEDDING_EVENTS.map((event, i) => {
                const isEven = i % 2 === 1;
                return (
                  <FloralSectionReveal key={event.id} delay={0.04}>
                    <article
                      className={`group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center`}
                    >
                      {/* Artwork Frame with scroll-linked parallax */}
                      <div
                        className={`lg:col-span-6 ${
                          isEven ? 'lg:order-2' : 'lg:order-1'
                        }`}
                      >
                        <ParallaxArtFrame className="aspect-[4/3] border border-line bg-cream shadow-[0_14px_34px_rgba(80,32,44,0.05)]">
                          <img
                            src={event.image}
                            alt={`${event.title} watercolor illustration`}
                            data-testid={`event-image-${event.id}`}
                            referrerPolicy="no-referrer"
                            className={`${
                              event.imageClassName ?? 'w-full h-full object-cover'
                            } watercolor-blend img-crisp transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                          />
                        </ParallaxArtFrame>
                      </div>

                      {/* Event Editorial Info */}
                      <div
                        className={`lg:col-span-6 ${
                          isEven ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                        }`}
                      >
                        <div className="flex items-start gap-4 border-b border-line pb-5 mb-6">
                          <span className="font-display text-5xl sm:text-[56px] leading-[0.86] tabular-nums text-ink font-normal">
                            {event.date}
                          </span>
                          <div className="font-mono text-[10px] tracking-[0.12em] leading-[1.85] text-soft">
                            <div>{event.monthYear}</div>
                            <div className="text-ink">
                              {String(i + 1).padStart(2, '0')} / {event.type}
                            </div>
                          </div>
                        </div>

                        <span className="font-mono text-[10px] tracking-[0.16em] text-gold-text">
                          {event.type}
                        </span>
                        <h3 className="font-display text-3xl sm:text-[34px] text-ink font-normal leading-[1.15] mt-2 mb-3">
                          {event.title}
                        </h3>
                        <p className="font-serif text-[15px] sm:text-[16px] leading-[1.78] text-soft">
                          {event.description}
                        </p>

                        <dl className="border-t border-line mt-6 pt-5 space-y-1.5 font-mono text-[11px] leading-[1.75]">
                          <dt className="text-ink tabular-nums">{event.time}</dt>
                          <dd className="text-soft">{event.place}</dd>
                          <dd className="text-gold-text pt-1">
                            Dress: {event.attire}
                          </dd>
                        </dl>
                      </div>
                    </article>
                  </FloralSectionReveal>
                );
              })}
            </div>
          </section>

          {/* VENUE SECTION */}
          <section
            id="venue"
            data-testid="venue-section"
            className="bg-sand/75 border-y border-line py-24 sm:py-32 px-5 sm:px-10 text-center relative overflow-hidden"
          >
            <FloralSectionReveal className="max-w-xl mx-auto">
              <span className="font-mono text-[10px] tracking-[0.18em] text-soft">
                A PLACE FOR OUR FAVOURITE PEOPLE
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-[58px] font-normal tracking-[-0.03em] leading-[1.08] text-ink mt-4 mb-5">
                Where Forever <em className="italic">Begins</em>
              </h2>
              <p className="font-serif text-[16px] leading-[1.75] text-soft">
                Under one sky, surrounded by the people we love.
              </p>

              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative mt-12 border border-line bg-paper px-8 py-12 sm:px-14 sm:py-14 shadow-[0_16px_38px_rgba(80,32,44,0.05)]"
              >
                <div
                  className="pointer-events-none absolute inset-[6px] border border-gold/25"
                  aria-hidden="true"
                />
                <span className="font-mono text-[10px] tracking-[0.16em] text-gold-text">
                  THE WEDDING VENUE
                </span>
                <h3 className="font-display text-4xl text-ink font-normal mt-4 mb-3">
                  {VENUE_DETAILS.name}
                </h3>
                <p className="font-serif text-[16px] leading-[1.8] text-soft mb-7">
                  {VENUE_DETAILS.addressLine1}
                  <br />
                  {VENUE_DETAILS.addressLine2}
                </p>
                <a
                  href={VENUE_DETAILS.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="directions-link"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] text-ink border-b border-gold pb-1 hover:text-gold-text transition-colors"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </a>
              </motion.div>
            </FloralSectionReveal>
          </section>

          {/* FAMILIES SECTION */}
          <section
            data-testid="families-section"
            className="py-24 sm:py-32 px-5 sm:px-10 max-w-4xl mx-auto text-center"
          >
            <FloralSectionReveal>
              <span className="font-mono text-[10px] tracking-[0.18em] text-soft">
                WITH LOVE, BLESSINGS &amp; OPEN HEARTS
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-[56px] font-normal tracking-[-0.03em] leading-[1.08] text-ink mt-4 mb-5">
                Together with our families
              </h2>
              <p className="font-serif text-[16px] leading-[1.75] text-soft max-w-lg mx-auto">
                The love that brought us here. The blessings that carry us
                forward.
              </p>
            </FloralSectionReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line mt-14 text-left">
              <FloralSectionReveal
                delay={0.05}
                className="bg-paper p-9 sm:p-12 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-gold-text">
                    {BRIDE_FAMILY.label}
                  </span>
                  <h3 className="font-display text-[28px] text-ink font-normal mt-5 mb-5">
                    {BRIDE_FAMILY.heading}
                  </h3>
                  <ul className="space-y-2.5 font-serif text-[15px] text-soft leading-[1.75]">
                    {BRIDE_FAMILY.members.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
                <LotusDivider className="mt-12 mx-0 max-w-[160px]" />
              </FloralSectionReveal>

              <FloralSectionReveal
                delay={0.12}
                className="bg-paper p-9 sm:p-12 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-gold-text">
                    {GROOM_FAMILY.label}
                  </span>
                  <h3 className="font-display text-[28px] text-ink font-normal mt-5 mb-5">
                    {GROOM_FAMILY.heading}
                  </h3>
                  <ul
                    data-testid="groom-family-names"
                    className="space-y-2.5 font-serif text-[15px] text-soft leading-[1.75]"
                  >
                    {GROOM_FAMILY.members.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
                <LotusDivider className="mt-12 mx-0 max-w-[160px]" />
              </FloralSectionReveal>
            </div>
          </section>

          {/* LITTLE MOMENTS GALLERY */}
          <section
            id="moments"
            data-testid="moments-section"
            className="pb-24 sm:pb-32 pt-8 px-5 sm:px-10 max-w-[1160px] mx-auto text-center"
          >
            <FloralSectionReveal>
              <span className="font-mono text-[10px] tracking-[0.18em] text-soft">
                OUR LOVE, IN LITTLE BRUSHSTROKES
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-[54px] font-normal tracking-[-0.03em] leading-[1.08] text-ink mt-4 mb-12">
                Moments to hold close
              </h2>
            </FloralSectionReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {GALLERY_MOMENTS.map((item, idx) => (
                <FloralSectionReveal key={item.id} delay={(idx % 3) * 0.06}>
                  <motion.button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <div className="aspect-square border border-line bg-cream overflow-hidden transition-shadow duration-300 group-hover:shadow-[0_14px_30px_rgba(80,32,44,0.08)]">
                      <img
                        src={item.image}
                        alt={item.title}
                        data-testid={`moment-image-${idx}`}
                        referrerPolicy="no-referrer"
                        className={
                          item.zoomed
                            ? 'w-full h-full object-cover scale-[1.22] object-center watercolor-blend img-crisp transition-transform duration-700 ease-out group-hover:scale-[1.26]'
                            : `w-full h-full object-contain p-2.5 sm:p-3 watercolor-blend img-crisp transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
                                item.objectPos ?? 'object-center'
                              }`
                        }
                      />
                    </div>
                    <div className="pt-3 flex flex-col min-[390px]:flex-row min-[390px]:items-baseline justify-between gap-1">
                      <span className="font-display text-[16px] sm:text-[17px] text-ink">
                        {item.title}
                      </span>
                      <span className="font-mono text-[10px] text-soft tracking-[0.06em] shrink-0">
                        {item.subtitle}
                      </span>
                    </div>
                  </motion.button>
                </FloralSectionReveal>
              ))}
            </div>
          </section>

          {/* INTERACTIVE RSVP SECTION */}
          <RsvpSection />
        </main>

        {/* ROYAL MAROON FOOTER */}
        <footer
          data-testid="site-footer"
          className="bg-ink text-paper text-center py-20 sm:py-32 px-4 sm:px-5"
        >
          <FloralSectionReveal className="max-w-xl mx-auto">
            <span className="font-mono text-[10px] tracking-[0.2em] text-gold-light">
              AND SO, OUR FOREVER BEGINS
            </span>
            <h2 className="font-display text-[clamp(2.2rem,6vw,4.6rem)] font-normal tracking-[-0.03em] leading-[1.06] mt-4 mb-5">
              From Us to <em className="italic">Always</em>
            </h2>
            <p className="font-mono text-[10.5px] sm:text-[11px] tracking-[0.1em] text-paper/75">
              With love, Shambhavi &amp; Mayank
              <span className="mx-2 text-gold-light" aria-hidden="true">
                ·
              </span>
              29 January 2027
            </p>

            <WeddingCountdown />

            <p className="font-mono text-[10px] tracking-[0.16em] text-gold-light mt-9">
              #FromUsToAlways
            </p>
          </FloralSectionReveal>
        </footer>

        {/* Gallery Lightbox Modal */}
        <GalleryLightbox
          items={GALLERY_MOMENTS}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />

        {/* Cinematic Wedding Video Invitation Modal & WebM Exporter */}
        <WeddingVideoPlayer
          isOpen={videoOpen}
          onClose={() => setVideoOpen(false)}
          activeTrack={activeTrack}
          customTrackName={customTrackName}
          onSelectTrack={handleSelectTrack}
          onUploadAudio={handleUploadAudio}
          onMusicStateChange={setMusicPlaying}
        />

        {/* Compact Floating Wedding Song Control (Audio-Only) */}
        {!videoOpen && (
          <FloatingMusicControl
            isPlaying={musicPlaying}
            isMuted={musicMuted}
            activeTrack={activeTrack}
            customTrackName={customTrackName}
            onTogglePlay={handleToggleMusic}
            onToggleMute={handleToggleMute}
            onSelectTrack={handleSelectTrack}
            onUploadAudio={handleUploadAudio}
          />
        )}
      </div>
    </MotionConfig>
  );
}

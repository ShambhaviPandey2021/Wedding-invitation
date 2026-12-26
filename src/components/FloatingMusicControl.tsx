import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music, Pause, Play, Upload, Volume2, VolumeX } from 'lucide-react';
import {
  MARRIAGE_TRACKS,
  MarriageTrackId,
} from '../audio/weddingMusicEngine';

export function FloatingMusicControl({
  isPlaying,
  isMuted,
  activeTrack,
  customTrackName,
  onTogglePlay,
  onToggleMute,
  onSelectTrack,
  onUploadAudio,
}: {
  isPlaying: boolean;
  isMuted: boolean;
  activeTrack: MarriageTrackId;
  customTrackName: string | null;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onSelectTrack: (track: MarriageTrackId) => void;
  onUploadAudio: (file: File) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeLabel =
    activeTrack === 'custom' && customTrackName
      ? customTrackName
      : MARRIAGE_TRACKS.find((t) => t.id === activeTrack)?.title ?? 'Music';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadAudio(file);
      setMenuOpen(false);
    }
    e.target.value = '';
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2">
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload custom wedding song"
      />

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-64 bg-paper border border-line shadow-[0_14px_34px_rgba(80,32,44,0.16)] p-3"
          >
            <div className="flex items-center justify-between border-b border-line pb-2 mb-2">
              <span className="font-mono text-[10px] tracking-[0.14em] text-soft">
                WEDDING MUSIC
              </span>
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Unmute music' : 'Mute music'}
                className="text-ink hover:text-gold-text transition-colors cursor-pointer p-1"
              >
                {isMuted ? (
                  <VolumeX className="w-3.5 h-3.5" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <div className="space-y-1">
              {MARRIAGE_TRACKS.map((track) => {
                const selected = track.id === activeTrack;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => {
                      onSelectTrack(track.id);
                      setMenuOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-2 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-ink text-paper'
                        : 'text-ink hover:bg-sand/80'
                    }`}
                  >
                    <div className="font-display text-[14px] leading-tight">
                      {track.title}
                    </div>
                    <div
                      className={`font-mono text-[9px] tracking-[0.06em] mt-0.5 ${
                        selected ? 'text-gold-light' : 'text-soft'
                      }`}
                    >
                      {track.subtitle}
                    </div>
                  </button>
                );
              })}

              {customTrackName && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectTrack('custom');
                    setMenuOpen(false);
                  }}
                  className={`w-full text-left px-2.5 py-2 transition-colors cursor-pointer ${
                    activeTrack === 'custom'
                      ? 'bg-ink text-paper'
                      : 'text-ink hover:bg-sand/80'
                  }`}
                >
                  <div className="font-display text-[14px] leading-tight truncate">
                    {customTrackName}
                  </div>
                  <div
                    className={`font-mono text-[9px] tracking-[0.06em] mt-0.5 ${
                      activeTrack === 'custom' ? 'text-gold-light' : 'text-soft'
                    }`}
                  >
                    Your Uploaded Song
                  </div>
                </button>
              )}
            </div>

            <div className="border-t border-line mt-2.5 pt-2.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full inline-flex items-center justify-center gap-1.5 border border-gold/60 bg-cream px-2.5 py-2 font-mono text-[10px] tracking-[0.08em] text-ink hover:bg-sand transition-colors cursor-pointer"
              >
                <Upload className="w-3 h-3" strokeWidth={1.8} />
                <span>Add Your MP3 Song</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center border border-gold/60 bg-paper/95 backdrop-blur-md shadow-[0_10px_28px_rgba(80,32,44,0.16)]">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
          data-testid="music-toggle-button"
          className="flex items-center gap-2 px-3 py-2.5 text-ink hover:bg-sand/70 transition-colors cursor-pointer min-h-[40px]"
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
          ) : (
            <Play className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
          )}
          <span className="font-mono text-[10px] tracking-[0.08em] whitespace-nowrap max-w-[130px] truncate">
            {isPlaying ? activeLabel : 'Play Music'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Choose wedding song"
          className="px-2.5 py-2.5 border-l border-line text-gold-text hover:text-ink hover:bg-sand/70 transition-colors cursor-pointer min-h-[40px]"
        >
          <Music className="w-3.5 h-3.5" strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}

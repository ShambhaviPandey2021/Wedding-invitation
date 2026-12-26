/**
 * Pure audio-only wedding music engine using the Web Audio API.
 * Includes four original romantic & traditional Indian wedding instrumentals
 * (zero embedded video players, works offline everywhere) AND supports loading
 * a user's own local audio file (.mp3 / .m4a / .wav) routed straight into both
 * speaker output and the exported wedding invitation video (.webm).
 */

export const UPLOADED_MIX_AUDIO_URL =
  '/assets/aistudio/Untitled_design_f9d9e421.mp3';

export const RHTDM_AUDIO_URL =
  '/assets/aistudio/rhtdm_mp3_vidssave.com_Love_At_First_Sight___Rehnaa_Hai_Terre_Dil_Mein___Madhavan___Dia_Mirza___Saif_Ali_Khan___RHTDM_1080P_71effd6f.mp3';

export type MarriageTrackId =
  | 'uploadedMix'
  | 'rhtdm'
  | 'title'
  | 'shehnai'
  | 'sangeet'
  | 'vows'
  | 'custom';

export interface MarriageTrack {
  id: MarriageTrackId;
  title: string;
  subtitle: string;
  audioUrl?: string;
}

export const MARRIAGE_TRACKS: MarriageTrack[] = [
  {
    id: 'uploadedMix',
    title: 'Flute & Beat Mix',
    subtitle: 'Uploaded Audio · Loop',
    audioUrl: UPLOADED_MIX_AUDIO_URL,
  },
  {
    id: 'rhtdm',
    title: 'Love At First Sight',
    subtitle: 'RHTDM · Audio Track',
    audioUrl: RHTDM_AUDIO_URL,
  },
  {
    id: 'title',
    title: 'Title Track',
    subtitle: 'Romantic Flute & Strings',
  },
  {
    id: 'shehnai',
    title: 'Mangal Shehnai',
    subtitle: 'Raga Yaman · Instrumental',
  },
  {
    id: 'sangeet',
    title: 'Sangeet Rhythm',
    subtitle: 'Bansuri & Soft Dholak',
  },
  {
    id: 'vows',
    title: 'Forever Vows',
    subtitle: 'Santoor & Warm Strings',
  },
];

// Musical frequencies based on Sa = D4 (293.66 Hz) in Raga Yaman (warm Lydian feel)
const NOTE: Record<string, number> = {
  Sa3: 146.83,
  Pa3: 220.0,
  Ni3: 277.18,
  Sa4: 293.66,
  Re4: 329.63,
  Ga4: 369.99,
  Ma4: 392.0,
  Ma4s: 415.3,
  Pa4: 440.0,
  Dha4: 493.88,
  Ni4: 554.37,
  Sa5: 587.33,
  Re5: 659.25,
  Ga5: 739.99,
};

class WeddingMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private mediaDest: MediaStreamAudioDestinationNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private stepTimer: number | null = null;
  private stepIndex = 0;
  private isPlaying = false;
  private isMuted = false;
  private currentTrack: MarriageTrackId = 'uploadedMix';

  // Shared audio-only element for bundled MP3 tracks (e.g. RHTDM) and user uploads
  private customAudioEl: HTMLAudioElement | null = null;
  private customSourceNode: MediaElementAudioSourceNode | null = null;
  private activeAudioSrc: string | null = null;
  private customObjectUrl: string | null = null;
  private customTrackName: string | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.36;
      this.masterGain.connect(this.ctx.destination);
      this.mediaDest = this.ctx.createMediaStreamDestination();
      this.masterGain.connect(this.mediaDest);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public getAudioStream(): MediaStream | null {
    this.ensureContext();
    return this.mediaDest ? this.mediaDest.stream : null;
  }

  public getCustomTrackName(): string | null {
    return this.customTrackName;
  }

  private getAudioUrlForTrack(trackId: MarriageTrackId): string | null {
    if (trackId === 'custom') return this.customObjectUrl;
    const found = MARRIAGE_TRACKS.find((t) => t.id === trackId);
    return found?.audioUrl ?? null;
  }

  private ensureAudioElement(ctx: AudioContext): HTMLAudioElement | null {
    if (!this.masterGain) return null;
    if (!this.customAudioEl) {
      const el = new Audio();
      el.loop = true;
      el.preload = 'auto';
      el.crossOrigin = 'anonymous';
      this.customAudioEl = el;
      this.customSourceNode = ctx.createMediaElementSource(el);
      this.customSourceNode.connect(this.masterGain);
    }
    return this.customAudioEl;
  }

  private loadAndPlayAudioUrl(ctx: AudioContext, url: string) {
    const el = this.ensureAudioElement(ctx);
    if (!el) return;
    if (this.activeAudioSrc !== url) {
      el.src = url;
      el.currentTime = 0;
      this.activeAudioSrc = url;
    }
    void el.play().catch(() => {
      // Autoplay blocked or aborted; user interaction will resume playback
    });
  }

  public setCustomAudioFile(file: File): string {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return file.name;

    if (this.customAudioEl) {
      this.customAudioEl.pause();
    }
    if (this.customObjectUrl) {
      URL.revokeObjectURL(this.customObjectUrl);
    }

    const url = URL.createObjectURL(file);
    this.customObjectUrl = url;
    this.customTrackName = file.name.replace(/\.[^/.]+$/, '');

    this.activeAudioSrc = null;
    this.currentTrack = 'custom';
    this.play('custom');
    return this.customTrackName;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : 0.36,
        this.ctx.currentTime,
        0.12
      );
    }
  }

  public setTrack(trackId: MarriageTrackId) {
    this.currentTrack = trackId;
    this.stepIndex = 0;
    const audioUrl = this.getAudioUrlForTrack(trackId);
    if (audioUrl) {
      this.stopLoop();
      this.stopDrone();
      if (this.isPlaying) {
        const ctx = this.ensureContext();
        if (ctx) this.loadAndPlayAudioUrl(ctx, audioUrl);
      }
      return;
    }
    if (this.customAudioEl) {
      this.customAudioEl.pause();
    }
    if (this.isPlaying) {
      this.stopLoop();
      this.startDrone(this.ctx!);
      this.startLoop();
    }
  }

  public play(trackId?: MarriageTrackId) {
    if (trackId) this.currentTrack = trackId;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.stopLoop();
    this.stopDrone();
    this.isPlaying = true;

    const audioUrl = this.getAudioUrlForTrack(this.currentTrack);
    if (audioUrl) {
      this.loadAndPlayAudioUrl(ctx, audioUrl);
      return;
    }

    if (this.customAudioEl) {
      this.customAudioEl.pause();
    }
    this.startDrone(ctx);
    this.startLoop();
  }

  public pause() {
    this.isPlaying = false;
    this.stopLoop();
    this.stopDrone();
    if (this.customAudioEl) {
      this.customAudioEl.pause();
    }
  }

  public restartCustomIfActive() {
    if (this.getAudioUrlForTrack(this.currentTrack) && this.customAudioEl) {
      this.customAudioEl.currentTime = 0;
    }
  }

  public dispose() {
    this.pause();
    if (this.customObjectUrl) {
      URL.revokeObjectURL(this.customObjectUrl);
      this.customObjectUrl = null;
    }
    this.activeAudioSrc = null;
    if (this.customAudioEl) {
      this.customAudioEl.src = '';
      this.customAudioEl = null;
      this.customSourceNode = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
      this.mediaDest = null;
    }
  }

  private startDrone(ctx: AudioContext) {
    this.stopDrone();
    if (!this.masterGain) return;

    const droneGain = ctx.createGain();
    droneGain.gain.setValueAtTime(0.001, ctx.currentTime);
    droneGain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 1.4);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 500;
    droneGain.connect(filter);
    filter.connect(this.masterGain);

    const freqs = [NOTE.Sa3, NOTE.Pa3, NOTE.Sa4 * 0.5];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 1 ? 'triangle' : 'sawtooth';
      osc.frequency.value = f;
      osc.detune.value = idx === 2 ? 4 : idx === 1 ? -2 : 0;
      const g = ctx.createGain();
      g.gain.value = idx === 0 ? 0.45 : idx === 1 ? 0.35 : 0.16;
      osc.connect(g);
      g.connect(droneGain);
      osc.start();
      this.droneOscs.push(osc);
    });
  }

  private stopDrone() {
    this.droneOscs.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Already stopped
      }
    });
    this.droneOscs = [];
  }

  private stopLoop() {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
  }

  private startLoop() {
    const intervalMs =
      this.currentTrack === 'sangeet'
        ? 390
        : this.currentTrack === 'title'
        ? 440
        : this.currentTrack === 'vows'
        ? 520
        : 620;

    this.triggerStep();
    this.stepTimer = window.setInterval(() => {
      if (!this.isPlaying) return;
      this.triggerStep();
    }, intervalMs);
  }

  private triggerStep() {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const i = this.stepIndex++;

    if (this.currentTrack === 'title') {
      // Romantic Title Track: expressive dreamy bansuri melody + gentle acoustic shimmer + warm pad
      const melody = [
        NOTE.Sa4,
        NOTE.Re4,
        NOTE.Ga4,
        NOTE.Pa4,
        0,
        NOTE.Ga4,
        NOTE.Re4,
        NOTE.Sa4,
        NOTE.Re4,
        NOTE.Ga4,
        NOTE.Ma4,
        NOTE.Ga4,
        NOTE.Re4,
        0,
        0,
        0,
        NOTE.Pa4,
        NOTE.Dha4,
        NOTE.Pa4,
        NOTE.Ga4,
        NOTE.Re4,
        NOTE.Ga4,
        NOTE.Pa4,
        NOTE.Sa5,
        0,
        NOTE.Ni4,
        NOTE.Dha4,
        NOTE.Pa4,
        NOTE.Ga4,
        NOTE.Re4,
        NOTE.Sa4,
        0,
      ];
      const freq = melody[i % melody.length];
      if (freq > 0) this.playBansuriNote(ctx, now, freq, 0.88);
      // Soft plucked acoustic accompaniment
      if (i % 2 === 0) {
        const arp = [NOTE.Sa4, NOTE.Ga4, NOTE.Pa4, NOTE.Re4, NOTE.Ma4, NOTE.Pa4];
        this.playSantoorNote(ctx, now, arp[(i / 2) % arp.length] * 0.5, 0.9);
      }
      if (i % 8 === 0) {
        const chordRoots = [NOTE.Sa4, NOTE.Re4, NOTE.Ga4, NOTE.Pa3];
        const root = chordRoots[Math.floor(i / 8) % chordRoots.length];
        this.playPadChord(ctx, now, [root, root * 1.25, root * 1.5], 3.4);
      }
      if (i % 4 === 0) this.playTablaPulse(ctx, now, 'low');
      if (i % 4 === 2) this.playTablaPulse(ctx, now, 'soft');
    } else if (this.currentTrack === 'shehnai') {
      const melody = [
        NOTE.Ni3,
        NOTE.Re4,
        NOTE.Ga4,
        0,
        NOTE.Ma4s,
        NOTE.Pa4,
        NOTE.Dha4,
        0,
        NOTE.Pa4,
        NOTE.Ma4s,
        NOTE.Ga4,
        NOTE.Re4,
        NOTE.Ga4,
        0,
        NOTE.Ni3,
        NOTE.Sa4,
        0,
        NOTE.Ga4,
        NOTE.Pa4,
        NOTE.Ni4,
        NOTE.Sa5,
        0,
        NOTE.Ni4,
        NOTE.Dha4,
        NOTE.Pa4,
        NOTE.Ma4s,
        NOTE.Ga4,
        NOTE.Re4,
        NOTE.Sa4,
        0,
        0,
        0,
      ];
      const freq = melody[i % melody.length];
      if (freq > 0) this.playShehnaiNote(ctx, now, freq, 0.92);
      if (i % 4 === 0) this.playTablaPulse(ctx, now, 'low');
      if (i % 4 === 2) this.playTablaPulse(ctx, now, 'soft');
    } else if (this.currentTrack === 'sangeet') {
      const melody = [
        NOTE.Sa4,
        NOTE.Ga4,
        NOTE.Pa4,
        NOTE.Pa4,
        NOTE.Dha4,
        NOTE.Pa4,
        NOTE.Ga4,
        NOTE.Re4,
        NOTE.Sa4,
        NOTE.Re4,
        NOTE.Ga4,
        NOTE.Ma4s,
        NOTE.Pa4,
        0,
        NOTE.Pa4,
        NOTE.Ni4,
        NOTE.Sa5,
        NOTE.Ni4,
        NOTE.Dha4,
        NOTE.Pa4,
        NOTE.Ga4,
        NOTE.Pa4,
        NOTE.Re4,
        NOTE.Sa4,
      ];
      const freq = melody[i % melody.length];
      if (freq > 0) this.playBansuriNote(ctx, now, freq, 0.42);
      const beat = i % 8;
      if (beat === 0 || beat === 3 || beat === 6) {
        this.playTablaPulse(ctx, now, 'low');
      } else if (beat === 2 || beat === 4 || beat === 7) {
        this.playTablaPulse(ctx, now, 'high');
      }
      if (beat % 2 === 1) {
        this.playGhungrooTick(ctx, now);
      }
    } else {
      const arp = [
        NOTE.Sa4,
        NOTE.Ga4,
        NOTE.Pa4,
        NOTE.Ni4,
        NOTE.Sa5,
        NOTE.Ni4,
        NOTE.Pa4,
        NOTE.Ga4,
        NOTE.Re4,
        NOTE.Ma4s,
        NOTE.Pa4,
        NOTE.Dha4,
        NOTE.Pa4,
        NOTE.Ma4s,
        NOTE.Ga4,
        NOTE.Re4,
      ];
      const freq = arp[i % arp.length];
      this.playSantoorNote(ctx, now, freq, 1.3);
      if (i % 8 === 0) {
        const root = i % 16 === 0 ? NOTE.Sa4 : NOTE.Re4;
        this.playPadChord(ctx, now, [root, root * 1.25, root * 1.5], 3.8);
      }
    }
  }

  private playShehnaiNote(
    ctx: AudioContext,
    start: number,
    freq: number,
    dur: number
  ) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, start);

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 5.4;
    lfoGain.gain.value = freq * 0.008;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = Math.min(1800, freq * 2.4);
    filter.Q.value = 2.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(0.24, start + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.16, start + dur * 0.65);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(start);
    lfo.start(start);
    osc.stop(start + dur + 0.05);
    lfo.stop(start + dur + 0.05);
  }

  private playBansuriNote(
    ctx: AudioContext,
    start: number,
    freq: number,
    dur: number
  ) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    // Gentle breath vibrato for realism
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 4.6;
    lfoGain.gain.value = freq * 0.006;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = freq * 3.0;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(0.26, start + 0.09);
    gain.gain.exponentialRampToValueAtTime(0.18, start + dur * 0.6);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(start);
    lfo.start(start);
    osc.stop(start + dur + 0.05);
    lfo.stop(start + dur + 0.05);
  }

  private playSantoorNote(
    ctx: AudioContext,
    start: number,
    freq: number,
    dur: number
  ) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    const harmonic = ctx.createOscillator();
    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, start);

    const hGain = ctx.createGain();
    hGain.gain.setValueAtTime(0.08, start);
    hGain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.2, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

    osc.connect(gain);
    harmonic.connect(hGain);
    hGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(start);
    harmonic.start(start);
    osc.stop(start + dur + 0.05);
    harmonic.stop(start + dur + 0.05);
  }

  private playPadChord(
    ctx: AudioContext,
    start: number,
    freqs: number[],
    dur: number
  ) {
    if (!this.masterGain) return;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 650;
    filter.connect(this.masterGain);

    freqs.forEach((f) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.055, start + 0.9);
      gain.gain.linearRampToValueAtTime(0.001, start + dur);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(start);
      osc.stop(start + dur + 0.05);
    });
  }

  private playTablaPulse(
    ctx: AudioContext,
    start: number,
    tone: 'low' | 'soft' | 'high'
  ) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    const base = tone === 'low' ? 115 : tone === 'high' ? 280 : 190;
    osc.frequency.setValueAtTime(base * 1.4, start);
    osc.frequency.exponentialRampToValueAtTime(base, start + 0.09);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(tone === 'low' ? 0.14 : 0.075, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(start);
    osc.stop(start + 0.25);
  }

  private playGhungrooTick(ctx: AudioContext, start: number) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(3600, start);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.025, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.045);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(start);
    osc.stop(start + 0.05);
  }
}

export const weddingMusic = new WeddingMusicEngine();

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Download,
  Pause,
  Play,
  RotateCcw,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ART } from '../data/weddingData';
import {
  MARRIAGE_TRACKS,
  MarriageTrackId,
  weddingMusic,
} from '../audio/weddingMusicEngine';

type AspectMode = 'landscape' | 'portrait';

interface VideoScene {
  id: string;
  image: string;
  kicker: string;
  title: string;
  subtitle: string;
  meta: string;
  durationMs: number;
  zoomFrom: number;
  zoomTo: number;
  panXFrom: number;
  panXTo: number;
  panYFrom: number;
  panYTo: number;
  cropFrame?: boolean;
  alignTop?: boolean;
  tint: string;
}

const SCENES: VideoScene[] = [
  {
    id: 'scene-ganesh',
    image: ART.ganesh,
    kicker: '॥ श्री गणेशाय नमः ॥',
    title: 'With Divine Blessings',
    subtitle: 'Vakra-Tunndda Maha-Kaaya · Suurya-Kotti Samaprabha',
    meta: 'The Pandey & Tripathi Families Invite You',
    durationMs: 5200,
    zoomFrom: 1.0,
    zoomTo: 1.08,
    panXFrom: 0,
    panXTo: 0,
    panYFrom: 6,
    panYTo: -6,
    tint: 'rgba(215, 195, 149, 0.24)',
  },
  {
    id: 'scene-couple',
    image: ART.hero,
    kicker: 'THE WEDDING CELEBRATION',
    title: 'Shambhavi & Mayank',
    subtitle: 'Two families, countless conversations, one forever.',
    meta: '29 January 2027 · Gorakhpur, Uttar Pradesh',
    durationMs: 5200,
    zoomFrom: 1.02,
    zoomTo: 1.11,
    panXFrom: -10,
    panXTo: 10,
    panYFrom: 4,
    panYTo: -6,
    alignTop: true,
    tint: 'rgba(232, 214, 207, 0.28)',
  },
  {
    id: 'scene-tilak',
    image: ART.tilak,
    kicker: '27 JANUARY 2027 · 01 / TILAK',
    title: "Mayank's Tilak Ceremony",
    subtitle: 'A sacred morning of blessings as celebrations begin.',
    meta: '7:00 AM IST · Pushpavatika Banquet Hall',
    durationMs: 4800,
    zoomFrom: 1.0,
    zoomTo: 1.09,
    panXFrom: 10,
    panXTo: -8,
    panYFrom: 0,
    panYTo: -4,
    tint: 'rgba(232, 204, 152, 0.22)',
  },
  {
    id: 'scene-sangeet',
    image: ART.sangeet,
    kicker: '28 JANUARY 2027 · 02 / SANGEET',
    title: 'Punjabi Night',
    subtitle: 'Dhol, dance, music and a whole lot of joy.',
    meta: '6:00 PM – 10:00 PM IST · Home, Gorakhpur',
    durationMs: 5000,
    zoomFrom: 1.02,
    zoomTo: 1.11,
    panXFrom: -12,
    panXTo: 8,
    panYFrom: 0,
    panYTo: -6,
    alignTop: true,
    tint: 'rgba(232, 182, 168, 0.24)',
  },
  {
    id: 'scene-haldi',
    image: ART.haldi,
    kicker: '29 JANUARY 2027 · 03 / HALDI',
    title: 'The Yellow Affair',
    subtitle: 'A little haldi, sunshine, and marigold showers.',
    meta: '11:00 AM – 1:00 PM IST · Green Lawn',
    durationMs: 5000,
    zoomFrom: 1.0,
    zoomTo: 1.09,
    panXFrom: 10,
    panXTo: -10,
    panYFrom: 0,
    panYTo: -5,
    alignTop: true,
    tint: 'rgba(240, 206, 128, 0.28)',
  },
  {
    id: 'scene-wedding',
    image: ART.wedding,
    kicker: '29 JANUARY 2027 · 04 / WEDDING',
    title: 'A Forever Beginning',
    subtitle: 'Sacred pheras around the fire, bound for eternity.',
    meta: '8:00 PM IST · Green Lawn, Sports College',
    durationMs: 5600,
    zoomFrom: 1.18,
    zoomTo: 1.29,
    panXFrom: 0,
    panXTo: 0,
    panYFrom: 6,
    panYTo: -6,
    cropFrame: true,
    tint: 'rgba(218, 178, 134, 0.28)',
  },
  {
    id: 'scene-vidai',
    image: ART.vidai,
    kicker: '30 JANUARY 2027 · 05 / VIDAI',
    title: 'A Bittersweet Goodbye',
    subtitle: 'Happy tears, warm hugs, and a new beginning.',
    meta: '7:00 AM IST · Green Lawn, Gorakhpur',
    durationMs: 5000,
    zoomFrom: 1.0,
    zoomTo: 1.09,
    panXFrom: -8,
    panXTo: 10,
    panYFrom: 0,
    panYTo: -4,
    tint: 'rgba(232, 204, 198, 0.26)',
  },
  {
    id: 'scene-finale',
    image: ART.hero,
    kicker: 'AND SO, OUR FOREVER BEGINS',
    title: 'From Us to Always',
    subtitle: 'We cannot wait to celebrate every moment with you.',
    meta: '29 January 2027 · #FromUsToAlways',
    durationMs: 5400,
    zoomFrom: 1.05,
    zoomTo: 1.0,
    panXFrom: 0,
    panXTo: 0,
    panYFrom: -4,
    panYTo: 2,
    alignTop: true,
    tint: 'rgba(215, 195, 149, 0.28)',
  },
];

const TOTAL_DURATION_MS = SCENES.reduce((acc, s) => acc + s.durationMs, 0);
const CROSSFADE_MS = 900;

interface Particle {
  x: number;
  y: number;
  r: number;
  speedY: number;
  speedX: number;
  alpha: number;
  kind: 'bokeh' | 'petal';
  rot: number;
  rotSpeed: number;
  color: string;
}

function createParticles(count: number): Particle[] {
  const petalColors = ['#d9943d', '#e8b6a8', '#c97d72', '#edd4a2'];
  return Array.from({ length: count }, (_, i) => {
    const isPetal = i % 3 === 0;
    return {
      x: Math.random(),
      y: Math.random(),
      r: isPetal ? 5 + Math.random() * 5 : 2 + Math.random() * 5,
      speedY: isPetal ? 0.032 + Math.random() * 0.025 : -0.012 - Math.random() * 0.016,
      speedX: (Math.random() - 0.5) * 0.018,
      alpha: isPetal ? 0.42 + Math.random() * 0.26 : 0.22 + Math.random() * 0.3,
      kind: isPetal ? 'petal' : 'bokeh',
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 1.4,
      color: isPetal ? petalColors[i % petalColors.length] : '#e6ca8a',
    };
  });
}

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function getSceneAt(elapsedMs: number): {
  index: number;
  localProgress: number;
  sceneStartMs: number;
  scene: VideoScene;
} {
  let cursor = 0;
  for (let i = 0; i < SCENES.length; i++) {
    const dur = SCENES[i].durationMs;
    if (elapsedMs < cursor + dur || i === SCENES.length - 1) {
      return {
        index: i,
        localProgress: Math.max(0, Math.min(1, (elapsedMs - cursor) / dur)),
        sceneStartMs: cursor,
        scene: SCENES[i],
      };
    }
    cursor += dur;
  }
  return {
    index: 0,
    localProgress: 0,
    sceneStartMs: 0,
    scene: SCENES[0],
  };
}

function drawCornerFlourish(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  sx: number,
  sy: number,
  size: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);
  ctx.strokeStyle = '#b59b65';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, size);
  ctx.lineTo(0, size * 0.22);
  ctx.quadraticCurveTo(0, 0, size * 0.22, 0);
  ctx.lineTo(size, 0);
  ctx.stroke();

  ctx.fillStyle = 'rgba(232, 214, 207, 0.65)';
  ctx.beginPath();
  ctx.moveTo(6, 6);
  ctx.quadraticCurveTo(size * 0.36, 6, size * 0.42, size * 0.42);
  ctx.quadraticCurveTo(6, size * 0.36, 6, 6);
  ctx.fill();
  ctx.strokeStyle = 'rgba(181, 155, 101, 0.7)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}

export function WeddingVideoPlayer({
  isOpen,
  onClose,
  activeTrack,
  customTrackName,
  onSelectTrack,
  onUploadAudio,
  onMusicStateChange,
}: {
  isOpen: boolean;
  onClose: () => void;
  activeTrack: MarriageTrackId;
  customTrackName: string | null;
  onSelectTrack: (track: MarriageTrackId) => void;
  onUploadAudio: (file: File) => void;
  onMusicStateChange: (playing: boolean) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<Record<string, HTMLImageElement>>({});
  const particlesRef = useRef<Particle[]>(createParticles(36));
  const elapsedRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  const [aspectMode, setAspectMode] = useState<AspectMode>('landscape');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentSceneIdx, setCurrentSceneIdx] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState('');
  const [assetsReady, setAssetsReady] = useState(false);

  const dims =
    aspectMode === 'landscape'
      ? { w: 1280, h: 720 }
      : { w: 720, h: 1280 };

  // Preload all unique wedding artwork images cleanly
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    const uniqueSrcs = Array.from(new Set(SCENES.map((s) => s.image)));
    let loaded = 0;

    uniqueSrcs.forEach((src) => {
      if (imagesRef.current[src]?.complete) {
        loaded++;
        if (loaded === uniqueSrcs.length && !cancelled) setAssetsReady(true);
        return;
      }
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        imagesRef.current[src] = img;
        loaded++;
        if (loaded === uniqueSrcs.length && !cancelled) setAssetsReady(true);
      };
      img.onerror = () => {
        loaded++;
        if (loaded === uniqueSrcs.length && !cancelled) setAssetsReady(true);
      };
      img.src = src;
    });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  const drawSceneLayer = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      scene: VideoScene,
      localProgress: number,
      opacity: number,
      W: number,
      H: number
    ) => {
      if (opacity <= 0.005) return;
      const eased = easeInOutSine(localProgress);
      const isPortrait = H > W;

      ctx.save();
      ctx.globalAlpha = opacity;

      // Soft warm ivory gradient backdrop matched to scene tone
      const bgGrad = ctx.createRadialGradient(
        W * 0.5,
        H * 0.42,
        Math.min(W, H) * 0.08,
        W * 0.5,
        H * 0.5,
        Math.max(W, H) * 0.72
      );
      bgGrad.addColorStop(0, '#fffaf2');
      bgGrad.addColorStop(0.55, '#f7f1e9');
      bgGrad.addColorStop(1, '#eadbcf');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Subtle golden atmospheric tint wash
      const glow = ctx.createRadialGradient(
        W * 0.5,
        H * 0.38,
        0,
        W * 0.5,
        H * 0.38,
        Math.min(W, H) * 0.58
      );
      glow.addColorStop(0, scene.tint);
      glow.addColorStop(1, 'rgba(247, 241, 233, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Artwork region (left-centered in landscape? Centered theatrical showcase works cleanly in both!)
      const img = imagesRef.current[scene.image];
      if (img && img.naturalWidth > 0) {
        const frameW = isPortrait ? W * 0.82 : W * 0.56;
        const frameH = isPortrait ? H * 0.48 : H * 0.62;
        const frameX = (W - frameW) / 2;
        const frameY = isPortrait ? H * 0.14 : H * 0.085;

        // Subtle recessed matte plate shadow for photographic depth
        ctx.save();
        ctx.fillStyle = '#fffaf2';
        ctx.shadowColor = 'rgba(80, 32, 44, 0.12)';
        ctx.shadowBlur = 32;
        ctx.shadowOffsetY = 12;
        ctx.fillRect(frameX - 6, frameY - 6, frameW + 12, frameH + 12);
        ctx.restore();

        // Clip artwork frame with delicate gold hairline
        ctx.save();
        ctx.beginPath();
        ctx.rect(frameX, frameY, frameW, frameH);
        ctx.clip();

        ctx.fillStyle = '#f8f1e8';
        ctx.fillRect(frameX, frameY, frameW, frameH);

        const zoom =
          scene.zoomFrom + (scene.zoomTo - scene.zoomFrom) * eased;
        const panX =
          (scene.panXFrom + (scene.panXTo - scene.panXFrom) * eased) *
          (W / 1280);
        const panY =
          (scene.panYFrom + (scene.panYTo - scene.panYFrom) * eased) *
          (H / 720);

        const imgAspect = img.naturalWidth / img.naturalHeight;
        const boxAspect = frameW / frameH;
        let drawW = frameW;
        let drawH = frameH;

        if (scene.cropFrame) {
          // Fill cleanly & crop outer border margin
          if (imgAspect > boxAspect) {
            drawH = frameH * zoom;
            drawW = drawH * imgAspect;
          } else {
            drawW = frameW * zoom;
            drawH = drawW / imgAspect;
          }
        } else if (imgAspect > boxAspect) {
          drawW = frameW * zoom;
          drawH = drawW / imgAspect;
        } else {
          drawH = frameH * zoom;
          drawW = drawH * imgAspect;
        }

        const dx = frameX + (frameW - drawW) / 2 + panX;
        const dy = scene.alignTop
          ? frameY + (frameH - drawH) * 0.16 + panY
          : frameY + (frameH - drawH) / 2 + panY;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, dx, dy, drawW, drawH);

        // Delicate soft edge vignette inside artwork frame
        const innerVig = ctx.createRadialGradient(
          frameX + frameW / 2,
          frameY + frameH / 2,
          Math.min(frameW, frameH) * 0.34,
          frameX + frameW / 2,
          frameY + frameH / 2,
          Math.max(frameW, frameH) * 0.68
        );
        innerVig.addColorStop(0, 'rgba(80, 32, 44, 0)');
        innerVig.addColorStop(1, 'rgba(80, 32, 44, 0.08)');
        ctx.fillStyle = innerVig;
        ctx.fillRect(frameX, frameY, frameW, frameH);
        ctx.restore();

        // Crisp hairline gold border around the artwork
        ctx.strokeStyle = 'rgba(181, 155, 101, 0.75)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(frameX, frameY, frameW, frameH);
      }

      // Animated calligraphic typography below frame
      const textFade =
        localProgress < 0.14
          ? localProgress / 0.14
          : localProgress > 0.88
          ? (1 - localProgress) / 0.12
          : 1;
      const textRise = (1 - Math.min(1, localProgress / 0.18)) * 18;
      const baseTextY = isPortrait ? H * 0.71 : H * 0.775;

      ctx.save();
      ctx.globalAlpha = opacity * Math.max(0, Math.min(1, textFade));
      ctx.textAlign = 'center';

      // Kicker
      ctx.fillStyle = '#8f723c';
      ctx.font = `500 ${isPortrait ? 18 : 15}px "DM Mono", monospace`;
      ctx.fillText(scene.kicker, W / 2, baseTextY + textRise);

      // Primary title
      ctx.fillStyle = '#50202c';
      ctx.font = `400 ${isPortrait ? 52 : 50}px "Playfair Display", Georgia, serif`;
      ctx.fillText(scene.title, W / 2, baseTextY + (isPortrait ? 60 : 54) + textRise);

      // Divider line with small center diamond
      const divY = baseTextY + (isPortrait ? 86 : 74) + textRise;
      ctx.strokeStyle = 'rgba(181, 155, 101, 0.7)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 96, divY);
      ctx.lineTo(W / 2 - 12, divY);
      ctx.moveTo(W / 2 + 12, divY);
      ctx.lineTo(W / 2 + 96, divY);
      ctx.stroke();

      ctx.fillStyle = '#b59b65';
      ctx.beginPath();
      ctx.moveTo(W / 2, divY - 4);
      ctx.lineTo(W / 2 + 4, divY);
      ctx.lineTo(W / 2, divY + 4);
      ctx.lineTo(W / 2 - 4, divY);
      ctx.closePath();
      ctx.fill();

      // Subtitle
      ctx.fillStyle = '#735a55';
      ctx.font = `italic 400 ${isPortrait ? 24 : 20}px "Lora", Georgia, serif`;
      ctx.fillText(
        scene.subtitle,
        W / 2,
        baseTextY + (isPortrait ? 124 : 104) + textRise
      );

      // Date / Venue metadata
      ctx.fillStyle = '#50202c';
      ctx.globalAlpha = opacity * Math.max(0, Math.min(1, textFade)) * 0.78;
      ctx.font = `400 ${isPortrait ? 17 : 14}px "DM Mono", monospace`;
      ctx.fillText(
        scene.meta,
        W / 2,
        baseTextY + (isPortrait ? 162 : 134) + textRise
      );
      ctx.restore();

      ctx.restore();
    },
    []
  );

  const renderFrame = useCallback(
    (dtSec: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const W = dims.w;
      const H = dims.h;

      const { index, localProgress, sceneStartMs, scene } = getSceneAt(
        elapsedRef.current
      );

      // Draw current scene
      drawSceneLayer(ctx, scene, localProgress, 1, W, H);

      // Smooth cross-dissolve into next scene during the final CROSSFADE_MS
      const msInScene = elapsedRef.current - sceneStartMs;
      const remainingMs = scene.durationMs - msInScene;
      if (remainingMs < CROSSFADE_MS && index < SCENES.length - 1) {
        const nextScene = SCENES[index + 1];
        const blend = 1 - remainingMs / CROSSFADE_MS;
        drawSceneLayer(ctx, nextScene, 0, easeInOutSine(blend), W, H);
      }

      // Floating golden bokeh motes & drifting petals for realistic cinematic depth
      const particles = particlesRef.current;
      particles.forEach((p) => {
        if (isPlaying) {
          p.y += p.speedY * dtSec;
          p.x += p.speedX * dtSec;
          p.rot += p.rotSpeed * dtSec;
          if (p.y > 1.06) {
            p.y = -0.05;
            p.x = Math.random();
          } else if (p.y < -0.06) {
            p.y = 1.05;
            p.x = Math.random();
          }
          if (p.x > 1.05) p.x = -0.04;
          if (p.x < -0.05) p.x = 1.04;
        }

        const px = p.x * W;
        const py = p.y * H;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        if (p.kind === 'petal') {
          ctx.translate(px, py);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r, p.r * 1.45, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const g = ctx.createRadialGradient(px, py, 0, px, py, p.r * 2.4);
          g.addColorStop(0, p.color);
          g.addColorStop(1, 'rgba(230, 202, 138, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(px, py, p.r * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // Outer cinematic frame vignette & antique-gold corner flourishes
      const outerPad = Math.min(W, H) * 0.032;
      ctx.strokeStyle = 'rgba(181, 155, 101, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(outerPad, outerPad, W - outerPad * 2, H - outerPad * 2);
      ctx.strokeStyle = 'rgba(217, 202, 184, 0.55)';
      ctx.lineWidth = 1;
      ctx.strokeRect(
        outerPad + 6,
        outerPad + 6,
        W - (outerPad + 6) * 2,
        H - (outerPad + 6) * 2
      );

      const cs = Math.min(W, H) * 0.068;
      drawCornerFlourish(ctx, outerPad, outerPad, 1, 1, cs);
      drawCornerFlourish(ctx, W - outerPad, outerPad, -1, 1, cs);
      drawCornerFlourish(ctx, outerPad, H - outerPad, 1, -1, cs);
      drawCornerFlourish(ctx, W - outerPad, H - outerPad, -1, -1, cs);

      // Gentle bottom film progress bar inside canvas
      const pct = Math.min(1, elapsedRef.current / TOTAL_DURATION_MS);
      ctx.fillStyle = 'rgba(181, 155, 101, 0.25)';
      ctx.fillRect(outerPad, H - outerPad - 3, W - outerPad * 2, 3);
      ctx.fillStyle = '#b59b65';
      ctx.fillRect(outerPad, H - outerPad - 3, (W - outerPad * 2) * pct, 3);

      setProgress(pct);
      setCurrentSceneIdx(index);
    },
    [dims.h, dims.w, drawSceneLayer, isPlaying]
  );

  // Stop export helper
  const finishExport = useCallback(() => {
    const rec = recorderRef.current;
    if (rec && rec.state !== 'inactive') {
      rec.stop();
    }
  }, []);

  // Main animation loop
  useEffect(() => {
    if (!isOpen || !assetsReady) return;
    lastFrameRef.current = performance.now();

    const tick = (now: number) => {
      const prev = lastFrameRef.current ?? now;
      const dtMs = Math.min(80, Math.max(0, now - prev));
      lastFrameRef.current = now;

      if (isPlaying) {
        elapsedRef.current += dtMs;
        if (elapsedRef.current >= TOTAL_DURATION_MS) {
          if (isExporting) {
            elapsedRef.current = TOTAL_DURATION_MS - 16;
            renderFrame(dtMs / 1000);
            finishExport();
            return;
          }
          elapsedRef.current = 0;
        }
      }

      renderFrame(dtMs / 1000);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [assetsReady, finishExport, isExporting, isOpen, isPlaying, renderFrame]);

  // Auto-play wedding music when opening video modal & keyboard Escape
  useEffect(() => {
    if (!isOpen) return;
    elapsedRef.current = 0;
    setProgress(0);
    setCurrentSceneIdx(0);
    setIsPlaying(true);
    setExportStatus('');
    weddingMusic.play(activeTrack);
    weddingMusic.setMuted(isMuted);
    onMusicStateChange(true);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishExport();
        onClose();
      }
      if (e.code === 'Space' && !isExporting) {
        e.preventDefault();
        setIsPlaying((p) => {
          const next = !p;
          if (next) {
            weddingMusic.play(activeTrack);
            onMusicStateChange(true);
          } else {
            weddingMusic.pause();
            onMusicStateChange(false);
          }
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleTogglePlay = () => {
    setIsPlaying((prev) => {
      const next = !prev;
      if (next) {
        weddingMusic.play(activeTrack);
        onMusicStateChange(true);
      } else {
        weddingMusic.pause();
        onMusicStateChange(false);
      }
      return next;
    });
  };

  const handleRestart = () => {
    elapsedRef.current = 0;
    setProgress(0);
    setCurrentSceneIdx(0);
    setIsPlaying(true);
    weddingMusic.play(activeTrack);
    onMusicStateChange(true);
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      weddingMusic.setMuted(next);
      return next;
    });
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isExporting) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    elapsedRef.current = ratio * TOTAL_DURATION_MS;
    setProgress(ratio);
  };

  const handleExportVideo = () => {
    const canvas = canvasRef.current;
    if (!canvas || typeof MediaRecorder === 'undefined') {
      setExportStatus('Video recording is not supported in this browser.');
      return;
    }

    try {
      setIsExporting(true);
      setExportStatus('Recording full invitation video with music...');
      elapsedRef.current = 0;
      setProgress(0);
      setCurrentSceneIdx(0);
      setIsPlaying(true);
      weddingMusic.restartCustomIfActive();
      weddingMusic.play(activeTrack);
      weddingMusic.setMuted(false);
      setIsMuted(false);
      onMusicStateChange(true);

      const videoStream = canvas.captureStream(30);
      const audioStream = weddingMusic.getAudioStream();
      const tracks: MediaStreamTrack[] = [...videoStream.getVideoTracks()];
      if (audioStream) {
        audioStream.getAudioTracks().forEach((t) => tracks.push(t));
      }
      const combined = new MediaStream(tracks);

      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')
        ? 'video/webm;codecs=vp9,opus'
        : MediaRecorder.isTypeSupported('video/webm;codecs=vp8,opus')
        ? 'video/webm;codecs=vp8,opus'
        : 'video/webm';

      const recorder = new MediaRecorder(combined, {
        mimeType,
        videoBitsPerSecond: 4_500_000,
      });

      recordedChunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          recordedChunksRef.current.push(ev.data);
        }
      };
      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Shambhavi-Mayank-Wedding-${
          aspectMode === 'portrait' ? '9x16' : '16x9'
        }.webm`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        setIsExporting(false);
        setExportStatus('Video downloaded successfully!');
        window.setTimeout(() => setExportStatus(''), 4000);
      };

      recorderRef.current = recorder;
      recorder.start(250);
    } catch {
      setIsExporting(false);
      setExportStatus('Unable to export video on this browser.');
    }
  };

  const handleClose = () => {
    if (isExporting) finishExport();
    onClose();
  };

  const elapsedSec = Math.floor((progress * TOTAL_DURATION_MS) / 1000);
  const totalSec = Math.floor(TOTAL_DURATION_MS / 1000);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Wedding video invitation"
          data-testid="wedding-video-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-ink-deep/92 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-paper border border-gold/50 shadow-2xl flex flex-col max-h-[96vh] overflow-hidden"
          >
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 sm:px-5 py-3 border-b border-line bg-cream">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-display text-base sm:text-lg text-ink truncate">
                  Wedding Invitation Film
                </span>
                <span className="hidden sm:inline font-mono text-[10px] tracking-[0.12em] text-soft">
                  {SCENES[currentSceneIdx]?.title}
                </span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {/* Aspect Ratio Toggle (16:9 / 9:16 for Reels & WhatsApp Status) */}
                <div className="flex border border-line bg-paper">
                  <button
                    type="button"
                    disabled={isExporting}
                    onClick={() => setAspectMode('landscape')}
                    className={`px-2.5 py-1.5 font-mono text-[10px] tracking-[0.06em] cursor-pointer transition-colors disabled:opacity-50 ${
                      aspectMode === 'landscape'
                        ? 'bg-ink text-paper'
                        : 'text-soft hover:text-ink'
                    }`}
                  >
                    16:9
                  </button>
                  <button
                    type="button"
                    disabled={isExporting}
                    onClick={() => setAspectMode('portrait')}
                    className={`px-2.5 py-1.5 font-mono text-[10px] tracking-[0.06em] border-l border-line cursor-pointer transition-colors disabled:opacity-50 ${
                      aspectMode === 'portrait'
                        ? 'bg-ink text-paper'
                        : 'text-soft hover:text-ink'
                    }`}
                  >
                    9:16
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close video invitation"
                  className="w-9 h-9 flex items-center justify-center text-ink hover:bg-sand transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.6} />
                </button>
              </div>
            </div>

            {/* Film Canvas Stage */}
            <div className="flex-1 min-h-0 bg-ink-deep/95 flex items-center justify-center p-2 sm:p-4 overflow-hidden">
              <div
                className={`relative flex items-center justify-center ${
                  aspectMode === 'landscape'
                    ? 'w-full max-w-[920px] aspect-[16/9]'
                    : 'h-[56vh] sm:h-[62vh] aspect-[9/16]'
                }`}
              >
                <canvas
                  ref={canvasRef}
                  width={dims.w}
                  height={dims.h}
                  onClick={!isExporting ? handleTogglePlay : undefined}
                  className="w-full h-full object-contain shadow-2xl cursor-pointer bg-paper"
                />
                {!assetsReady && (
                  <div className="absolute inset-0 bg-paper flex items-center justify-center font-mono text-[11px] tracking-[0.14em] text-soft">
                    Preparing film artwork...
                  </div>
                )}
              </div>
            </div>

            {/* Scrubber & Controls */}
            <div className="px-3.5 sm:px-5 py-3.5 border-t border-line bg-cream space-y-3">
              {/* Interactive Progress Scrubber */}
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] tabular-nums text-soft w-8 text-right shrink-0">
                  0:{String(elapsedSec).padStart(2, '0')}
                </span>
                <div
                  onClick={handleScrub}
                  className="relative h-2 flex-1 bg-line/70 cursor-pointer overflow-hidden"
                  role="progressbar"
                  aria-valuenow={Math.round(progress * 100)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full bg-ink transition-[width] duration-75"
                    style={{ width: `${progress * 100}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] tabular-nums text-soft w-8 shrink-0">
                  0:{String(totalSec).padStart(2, '0')}
                </span>
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    disabled={isExporting}
                    onClick={handleTogglePlay}
                    className="inline-flex items-center gap-1.5 bg-ink text-paper px-3.5 py-2 font-mono text-[10px] tracking-[0.1em] hover:bg-ink-deep transition-colors cursor-pointer disabled:opacity-50 min-h-[38px]"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>Play</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={isExporting}
                    onClick={handleRestart}
                    aria-label="Restart video"
                    className="w-9 h-9 border border-line bg-paper flex items-center justify-center text-ink hover:border-ink transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label={isMuted ? 'Unmute music' : 'Mute music'}
                    className="w-9 h-9 border border-line bg-paper flex items-center justify-center text-ink hover:border-ink transition-colors cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-3.5 h-3.5" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Audio-Only Marriage Song Picker + Optional MP3 Upload */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="audio/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) onUploadAudio(file);
                      e.target.value = '';
                    }}
                    className="hidden"
                    aria-label="Upload custom song file"
                  />

                  <select
                    aria-label="Select marriage song"
                    value={activeTrack}
                    onChange={(e) =>
                      onSelectTrack(e.target.value as MarriageTrackId)
                    }
                    className="border border-line bg-paper px-2.5 py-2 font-mono text-[10px] text-ink focus:outline-none focus:border-ink cursor-pointer min-h-[38px] max-w-[170px]"
                  >
                    {MARRIAGE_TRACKS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title}
                      </option>
                    ))}
                    {customTrackName && (
                      <option value="custom">{customTrackName}</option>
                    )}
                  </select>

                  <button
                    type="button"
                    disabled={isExporting}
                    onClick={() => fileInputRef.current?.click()}
                    title="Upload your own MP3 song"
                    className="inline-flex items-center gap-1 border border-line bg-paper text-ink px-2.5 py-2 font-mono text-[10px] tracking-[0.06em] hover:border-ink transition-colors cursor-pointer disabled:opacity-50 min-h-[38px] whitespace-nowrap"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Add MP3</span>
                  </button>

                  <button
                    type="button"
                    disabled={isExporting || !assetsReady}
                    onClick={handleExportVideo}
                    data-testid="download-video-button"
                    className="inline-flex items-center gap-1.5 border border-gold bg-paper text-ink px-3.5 py-2 font-mono text-[10px] tracking-[0.08em] hover:bg-sand transition-colors cursor-pointer disabled:opacity-60 min-h-[38px] whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>
                      {isExporting
                        ? `Recording ${Math.round(progress * 100)}%`
                        : 'Download Video'}
                    </span>
                  </button>
                </div>
              </div>

              {exportStatus && (
                <p className="font-mono text-[10px] tracking-[0.08em] text-gold-text text-center">
                  {exportStatus}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

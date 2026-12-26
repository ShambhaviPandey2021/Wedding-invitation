import React from 'react';
import { motion } from 'framer-motion';

/**
 * Multi-layered antique-gold sacred lotus mandala centered behind Lord Ganesha.
 * Uses pure geometric fine-line SVG paths with slow counter-rotation.
 */
export function SacredMandala({ className = '' }: { className?: string }) {
  const outerPetals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerPetals = Array.from({ length: 12 }, (_, i) => i * 30);
  const dots = Array.from({ length: 24 }, (_, i) => i * 15);

  return (
    <div
      className={`pointer-events-none select-none relative flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      {/* Soft warm breathing aura */}
      <div
        className="absolute w-[78%] h-[78%] rounded-full animate-halo-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(215,195,149,0.34) 0%, rgba(232,214,207,0.22) 48%, rgba(247,241,233,0) 74%)',
        }}
      />

      {/* Outer slowly rotating lotus ring */}
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full animate-mandala-slow opacity-70"
        fill="none"
      >
        <circle cx="200" cy="200" r="192" stroke="#b59b65" strokeWidth="0.7" strokeDasharray="3 5" />
        <circle cx="200" cy="200" r="182" stroke="#d9cab8" strokeWidth="0.8" />
        <circle cx="200" cy="200" r="168" stroke="#b59b65" strokeWidth="0.6" strokeOpacity="0.6" />

        {outerPetals.map((deg) => (
          <g key={`op-${deg}`} transform={`rotate(${deg} 200 200)`}>
            <path
              d="M200 18 C209 34 209 48 200 58 C191 48 191 34 200 18Z"
              stroke="#b59b65"
              strokeWidth="0.75"
              fill="#fffaf2"
              fillOpacity="0.45"
            />
            <circle cx="200" cy="36" r="1.5" fill="#b59b65" fillOpacity="0.7" />
            <path d="M200 58 L200 66" stroke="#b59b65" strokeWidth="0.5" strokeOpacity="0.6" />
          </g>
        ))}

        {dots.map((deg) => (
          <circle
            key={`dt-${deg}`}
            cx="200"
            cy="26"
            r="1.3"
            fill="#8a716c"
            fillOpacity="0.45"
            transform={`rotate(${deg + 7.5} 200 200)`}
          />
        ))}
      </svg>

      {/* Inner counter-rotating sacred geometry ring */}
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full animate-mandala-reverse opacity-75"
        fill="none"
      >
        <circle cx="200" cy="200" r="134" stroke="#b59b65" strokeWidth="0.8" />
        <circle cx="200" cy="200" r="124" stroke="#c99c8c" strokeWidth="0.6" strokeDasharray="2 4" />
        <circle cx="200" cy="200" r="102" stroke="#b59b65" strokeWidth="0.6" strokeOpacity="0.6" />

        {innerPetals.map((deg) => (
          <g key={`ip-${deg}`} transform={`rotate(${deg} 200 200)`}>
            <path
              d="M200 68 C214 86 212 104 200 116 C188 104 186 86 200 68Z"
              stroke="#b59b65"
              strokeWidth="0.7"
              fill="#e8d6cf"
              fillOpacity="0.22"
            />
            <path
              d="M200 76 C206 87 206 96 200 104 C194 96 194 87 200 76Z"
              stroke="#8f723c"
              strokeWidth="0.5"
              strokeOpacity="0.6"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Overhead mango-leaf and marigold garland (Toran) draping cleanly across
 * the upper edge of the opening Ganesh blessing card.
 */
export function ToranGarland({ className = '' }: { className?: string }) {
  const leafPositions = Array.from({ length: 13 }, (_, i) => 60 + i * 73.3);
  const bellDropPositions = [110, 290, 500, 710, 890];

  return (
    <motion.div
      className={`pointer-events-none select-none w-full overflow-hidden ${className}`}
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1000 108"
        className="w-full h-auto block"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
      >
        {/* Main gilded cord */}
        <path
          d="M0 10 Q125 46 250 16 Q375 46 500 14 Q625 46 750 16 Q875 46 1000 10"
          stroke="#b59b65"
          strokeWidth="1.2"
        />
        <path
          d="M0 15 Q125 51 250 21 Q375 51 500 19 Q625 51 750 21 Q875 51 1000 15"
          stroke="#d9cab8"
          strokeWidth="0.8"
          strokeDasharray="3 4"
        />

        {/* Delicate mango leaves along the arch */}
        {leafPositions.map((x, idx) => {
          const curveOffset = Math.sin((idx / 12) * Math.PI * 4) * 8 + 18;
          return (
            <g key={`leaf-${x}`} transform={`translate(${x}, ${curveOffset})`}>
              <path
                d="M0 0 C-7 16 -5 30 0 42 C5 30 7 16 0 0Z"
                fill="#8a9677"
                fillOpacity="0.62"
                stroke="#6b7759"
                strokeWidth="0.6"
              />
              <path d="M0 3 L0 39" stroke="#f7f1e9" strokeWidth="0.5" strokeOpacity="0.65" />
            </g>
          );
        })}

        {/* Marigold & jasmine clusters at arch crests */}
        {[250, 500, 750].map((cx, i) => (
          <g key={`cluster-${cx}`} transform={`translate(${cx}, ${i === 1 ? 18 : 20})`}>
            <circle cx="-11" cy="2" r="5" fill="#d9943d" fillOpacity="0.85" />
            <circle cx="11" cy="2" r="5" fill="#d9943d" fillOpacity="0.85" />
            <circle cx="0" cy="4" r="6.5" fill="#c97d32" fillOpacity="0.9" />
            <circle cx="0" cy="4" r="3" fill="#ecc479" fillOpacity="0.9" />
            <circle cx="-5.5" cy="11" r="3.4" fill="#fffaf2" stroke="#d9cab8" strokeWidth="0.6" />
            <circle cx="5.5" cy="11" r="3.4" fill="#fffaf2" stroke="#d9cab8" strokeWidth="0.6" />
          </g>
        ))}

        {/* Small lotus droplets along dips */}
        {bellDropPositions.map((bx, i) => {
          const yBase = i % 2 === 0 ? 32 : 34;
          return (
            <g key={`drop-${bx}`} transform={`translate(${bx}, ${yBase})`}>
              <line x1="0" y1="0" x2="0" y2="26" stroke="#b59b65" strokeWidth="0.9" />
              <circle cx="0" cy="8" r="2.5" fill="#fffaf2" stroke="#b59b65" strokeWidth="0.6" />
              <circle cx="0" cy="16" r="2.2" fill="#e5ab57" />
              <path
                d="M-6 36 C-5 29 -2.5 26 0 26 C2.5 26 5 29 6 36 Z"
                fill="#b59b65"
                fillOpacity="0.85"
                stroke="#8f723c"
                strokeWidth="0.6"
              />
              <circle cx="0" cy="39" r="2" fill="#50202c" fillOpacity="0.7" />
            </g>
          );
        })}
      </svg>
    </motion.div>
  );
}

/**
 * Symmetrical hanging wedding bell & mogra jasmine latkan strand for the upper sides.
 */
export function HangingLatkan({
  side,
  length = 'tall',
  className = '',
}: {
  side: 'left' | 'right';
  length?: 'tall' | 'medium';
  className?: string;
}) {
  const height = length === 'tall' ? 230 : 165;
  const pearls = length === 'tall' ? [26, 46, 66, 98, 118, 148, 168] : [22, 42, 72, 92, 118];

  return (
    <motion.div
      className={`pointer-events-none select-none ${
        side === 'left' ? 'animate-sway' : 'animate-sway-alt'
      } ${className}`}
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <svg
        width="44"
        height={height}
        viewBox={`0 0 44 ${height}`}
        fill="none"
        className="overflow-visible"
      >
        <line x1="22" y1="0" x2="22" y2={height - 34} stroke="#b59b65" strokeWidth="0.9" />

        {pearls.map((py, idx) =>
          idx % 3 === 1 ? (
            <g key={py} transform={`translate(22, ${py})`}>
              <circle cx="0" cy="0" r="6" fill="#d9943d" fillOpacity="0.86" />
              <circle cx="0" cy="0" r="3" fill="#f3cd7e" />
              <circle cx="-4" cy="-3" r="1.4" fill="#c97d32" />
              <circle cx="4" cy="3" r="1.4" fill="#c97d32" />
            </g>
          ) : (
            <g key={py} transform={`translate(22, ${py})`}>
              <circle cx="0" cy="0" r="3.6" fill="#fffaf2" stroke="#d9cab8" strokeWidth="0.7" />
              <circle cx="0" cy="0" r="1.1" fill="#b59b65" />
            </g>
          )
        )}

        {/* Small lotus cap */}
        <g transform={`translate(22, ${height - 40})`}>
          <path
            d="M-9 10 C-6 2 0 -4 0 -4 C0 -4 6 2 9 10 Z"
            fill="#50202c"
            fillOpacity="0.88"
            stroke="#b59b65"
            strokeWidth="0.7"
          />
          <path
            d="M-12 18 C-10 11 -5 8 0 8 C5 8 10 11 12 18 Z"
            fill="#b59b65"
            stroke="#8f723c"
            strokeWidth="0.6"
          />
          <line x1="-12" y1="18" x2="12" y2="18" stroke="#50202c" strokeWidth="0.8" />
          {/* Delicate hanging tassel pearls */}
          {[-7, 0, 7].map((tx, ti) => (
            <g key={tx}>
              <line
                x1={tx}
                y1="18"
                x2={tx}
                y2={ti === 1 ? 30 : 25}
                stroke="#b59b65"
                strokeWidth="0.6"
              />
              <circle
                cx={tx}
                cy={ti === 1 ? 32 : 27}
                r={ti === 1 ? 2.4 : 1.7}
                fill={ti === 1 ? '#50202c' : '#d9cab8'}
              />
            </g>
          ))}
        </g>
      </svg>
    </motion.div>
  );
}

/**
 * Ornate brass wedding diya with softly flickering warm flame and rising golden spark motes.
 */
export function BrassDiya({
  flip = false,
  className = '',
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`pointer-events-none select-none relative flex items-center justify-center ${className}`}
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      {/* Warm ambient radial light glow behind flame */}
      <div
        className="absolute -top-6 w-24 h-24 rounded-full animate-diya-glow"
        style={{
          background:
            'radial-gradient(circle, rgba(242,188,87,0.48) 0%, rgba(217,148,61,0.16) 45%, rgba(247,241,233,0) 72%)',
        }}
      />

      <svg width="84" height="84" viewBox="0 0 84 84" fill="none" className="relative z-10">
        {/* Rising golden motes */}
        <circle cx="42" cy="24" r="1.4" fill="#d9943d" className="animate-spark-float" />
        <circle
          cx="38"
          cy="28"
          r="1"
          fill="#ecc479"
          className="animate-spark-float"
          style={{ animationDelay: '1.3s' }}
        />

        {/* Flame outer + inner core */}
        <g className="animate-diya-flicker">
          <path
            d="M42 15 C47 24 49 30 42 36 C35 30 37 24 42 15Z"
            fill="url(#diyaFlameOuter)"
          />
          <path
            d="M42 22 C44.5 27 45.2 31 42 34.5 C38.8 31 39.5 27 42 22Z"
            fill="#fff8dc"
          />
        </g>

        {/* Subtle cotton wick */}
        <path d="M42 35 L42 40" stroke="#50202c" strokeWidth="1.4" strokeLinecap="round" />

        {/* Brass oil reservoir & petals */}
        <path
          d="M16 44 C18 39 29 37 42 37 C55 37 66 39 68 44 C64 56 54 62 42 62 C30 62 20 56 16 44Z"
          fill="url(#brassBody)"
          stroke="#7e6132"
          strokeWidth="0.9"
        />
        <ellipse cx="42" cy="43.5" rx="22" ry="4.5" fill="#d9943d" fillOpacity="0.45" />
        <ellipse
          cx="42"
          cy="43.5"
          rx="25"
          ry="5.5"
          stroke="#8f723c"
          strokeWidth="0.7"
        />
        {/* Decorative engraved rim scallops */}
        <path
          d="M22 49 Q27 54 32 49 Q37 54 42 49 Q47 54 52 49 Q57 54 62 49"
          stroke="#7e6132"
          strokeWidth="0.7"
          strokeOpacity="0.65"
        />

        {/* Pedestal stand */}
        <path
          d="M35 61 L49 61 L53 68 L31 68 Z"
          fill="url(#brassBody)"
          stroke="#7e6132"
          strokeWidth="0.8"
        />
        <path
          d="M26 71 Q42 66 58 71"
          stroke="#b59b65"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Resting marigold petal beside diya */}
        <ellipse cx="21" cy="69" rx="5" ry="2.2" fill="#d9943d" fillOpacity="0.72" transform="rotate(-14 21 69)" />
        <ellipse cx="64" cy="69" rx="4.5" ry="2" fill="#c97d72" fillOpacity="0.68" transform="rotate(12 64 69)" />

        <defs>
          <linearGradient id="diyaFlameOuter" x1="42" y1="15" x2="42" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fff0a8" />
            <stop offset="55%" stopColor="#ee9d34" />
            <stop offset="100%" stopColor="#b84a2a" />
          </linearGradient>
          <linearGradient id="brassBody" x1="18" y1="42" x2="66" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d9be83" />
            <stop offset="45%" stopColor="#b59b65" />
            <stop offset="100%" stopColor="#896b38" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/**
 * Refined fine-line antique gold lotus corner ornament for stationery frames.
 */
export function CornerLotusFlourish({
  position,
  className = '',
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}) {
  const rotation =
    position === 'tl'
      ? 'rotate(0)'
      : position === 'tr'
      ? 'scale(-1, 1)'
      : position === 'bl'
      ? 'scale(1, -1)'
      : 'scale(-1, -1)';

  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      style={{ transform: rotation }}
      aria-hidden="true"
    >
      <path d="M2 54 L2 14 C2 7 7 2 14 2 L54 2" stroke="#b59b65" strokeWidth="1" />
      <path d="M7 42 L7 16 C7 11 11 7 16 7 L42 7" stroke="#d9cab8" strokeWidth="0.7" />
      <path
        d="M8 8 C15 8 19 12 21 19 C14 17 10 13 8 8Z"
        fill="#e8d6cf"
        fillOpacity="0.6"
        stroke="#b59b65"
        strokeWidth="0.8"
      />
      <path
        d="M12 22 C16 18 22 18 26 22"
        stroke="#b59b65"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
      <path
        d="M22 12 C18 16 18 22 22 26"
        stroke="#b59b65"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
      <circle cx="24" cy="24" r="1.6" fill="#50202c" fillOpacity="0.55" />
    </svg>
  );
}

/**
 * Symmetrical fine-line gold lotus divider tying the Ganesh card to all interior sections.
 */
export function LotusDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 w-full max-w-[260px] mx-auto select-none ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/60 to-gold" />
      <svg width="42" height="20" viewBox="0 0 42 20" fill="none" className="shrink-0">
        <path
          d="M21 2 C24 7 24 12 21 17 C18 12 18 7 21 2Z"
          fill="#e8d6cf"
          stroke="#b59b65"
          strokeWidth="0.8"
        />
        <path
          d="M21 17 C15 16 11 12 9 7 C14 8 18 11 21 17Z"
          fill="#fffaf2"
          stroke="#b59b65"
          strokeWidth="0.75"
        />
        <path
          d="M21 17 C27 16 31 12 33 7 C28 8 24 11 21 17Z"
          fill="#fffaf2"
          stroke="#b59b65"
          strokeWidth="0.75"
        />
        <circle cx="5" cy="10" r="1.2" fill="#b59b65" />
        <circle cx="37" cy="10" r="1.2" fill="#b59b65" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/60 to-gold" />
    </div>
  );
}

/**
 * Clean, understated symmetrical side vine flourish specifically for the left & right
 * margins of the opening Ganesh card.
 */
export function OpeningSideVine({
  side,
  className = '',
}: {
  side: 'left' | 'right';
  className?: string;
}) {
  return (
    <motion.div
      className={`pointer-events-none select-none ${className}`}
      initial={{ opacity: 0, x: side === 'left' ? -18 : 18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      style={{ transform: side === 'right' ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      <svg width="88" height="460" viewBox="0 0 88 460" fill="none" className="h-full w-auto">
        {/* Graceful main stem */}
        <path
          d="M20 12 C42 78 14 148 34 220 C52 288 18 360 30 448"
          stroke="#b59b65"
          strokeWidth="0.95"
          strokeOpacity="0.72"
        />

        {/* Delicate paisley (ambi) motif near top */}
        <g transform="translate(26, 74)">
          <path
            d="M0 0 C18 -10 34 4 28 20 C24 31 11 32 4 24 C-1 18 -2 8 0 0Z"
            fill="#e8d6cf"
            fillOpacity="0.35"
            stroke="#b59b65"
            strokeWidth="0.85"
          />
          <circle cx="15" cy="14" r="3" stroke="#50202c" strokeWidth="0.6" strokeOpacity="0.55" />
          <circle cx="15" cy="14" r="1" fill="#b59b65" />
        </g>

        {/* Mango leaves along stem */}
        <path
          d="M26 142 C44 134 56 140 60 152 C46 154 34 150 26 142Z"
          fill="#8a9677"
          fillOpacity="0.36"
          stroke="#6b7759"
          strokeWidth="0.65"
        />
        <path
          d="M24 190 C10 182 4 190 4 202 C14 204 20 198 24 190Z"
          fill="#8a9677"
          fillOpacity="0.32"
          stroke="#6b7759"
          strokeWidth="0.65"
        />

        {/* Sacred lotus bud mid-vine */}
        <g transform="translate(36, 224)">
          <path
            d="M0 0 C14 -14 28 -10 34 2 C22 10 10 8 0 0Z"
            fill="#f2ded6"
            fillOpacity="0.75"
            stroke="#b59b65"
            strokeWidth="0.8"
          />
          <path
            d="M4 1 C14 -6 22 -4 26 2"
            stroke="#50202c"
            strokeWidth="0.55"
            strokeOpacity="0.45"
          />
          <circle cx="38" cy="2" r="1.8" fill="#d9943d" fillOpacity="0.8" />
        </g>

        {/* Delicate wedding bell chime */}
        <g transform="translate(26, 286)">
          <line x1="0" y1="0" x2="18" y2="12" stroke="#b59b65" strokeWidth="0.7" />
          <line x1="18" y1="12" x2="18" y2="28" stroke="#b59b65" strokeWidth="0.7" />
          <path
            d="M11 36 C12 29 15 26 18 26 C21 26 24 29 25 36 Z"
            fill="#b59b65"
            fillOpacity="0.55"
            stroke="#8f723c"
            strokeWidth="0.7"
          />
          <circle cx="18" cy="39" r="2" fill="#50202c" fillOpacity="0.55" />
        </g>

        {/* Miniature auspicious Kalash near bottom */}
        <g transform="translate(32, 378)">
          <path
            d="M0 10 C4 1 12 -4 16 -4 C20 -4 28 1 32 10 C28 19 22 24 16 24 C10 24 4 19 0 10Z"
            fill="#fffaf2"
            fillOpacity="0.8"
            stroke="#b59b65"
            strokeWidth="0.85"
          />
          <path d="M8 -2 L24 -2" stroke="#b59b65" strokeWidth="0.9" />
          <path d="M16 -14 C19 -10 20 -5 16 -2 C12 -5 13 -10 16 -14Z" fill="#a87c54" fillOpacity="0.7" />
          <path d="M12 -4 C6 -10 2 -8 1 -3" stroke="#6b7759" strokeWidth="0.8" />
          <path d="M20 -4 C26 -10 30 -8 31 -3" stroke="#6b7759" strokeWidth="0.8" />
          <circle cx="16" cy="10" r="2.2" fill="#50202c" fillOpacity="0.5" />
        </g>

        {/* Delicate floating gold buds */}
        <circle cx="52" cy="112" r="1.5" fill="#b59b65" fillOpacity="0.75" />
        <circle cx="14" cy="252" r="1.4" fill="#d9943d" fillOpacity="0.7" />
        <circle cx="58" cy="336" r="1.5" fill="#b59b65" fillOpacity="0.65" />
      </svg>
    </motion.div>
  );
}

/**
 * Clean, airy, symmetrical vertical marriage border decorations running discreetly
 * along the outer left & right margins of the main invitation body on desktop.
 * Keeps center content completely unobstructed and uncluttered.
 */
export function MarriageSideBorders() {
  const renderMotif = (key: string, kind: 'lotus' | 'paisley' | 'bell' | 'kalash' | 'diamond') => {
    switch (kind) {
      case 'lotus':
        return (
          <svg key={key} width="32" height="24" viewBox="0 0 32 24" fill="none" aria-hidden="true">
            <path d="M16 3 C19 9 19 15 16 20 C13 15 13 9 16 3Z" fill="#e8d6cf" stroke="#b59b65" strokeWidth="0.8" />
            <path d="M16 20 C10 19 6 15 4 9 C9 10 13 14 16 20Z" fill="#fffaf2" stroke="#b59b65" strokeWidth="0.75" />
            <path d="M16 20 C22 19 26 15 28 9 C23 10 19 14 16 20Z" fill="#fffaf2" stroke="#b59b65" strokeWidth="0.75" />
          </svg>
        );
      case 'paisley':
        return (
          <svg key={key} width="26" height="30" viewBox="0 0 26 30" fill="none" aria-hidden="true">
            <path
              d="M13 3 C19 7 22 15 18 22 C14 27 7 26 5 20 C3 14 7 9 13 3Z"
              fill="#fffaf2"
              stroke="#b59b65"
              strokeWidth="0.8"
            />
            <circle cx="12" cy="18" r="2.2" stroke="#50202c" strokeWidth="0.6" strokeOpacity="0.6" />
          </svg>
        );
      case 'bell':
        return (
          <svg key={key} width="24" height="30" viewBox="0 0 24 30" fill="none" aria-hidden="true">
            <line x1="12" y1="0" x2="12" y2="9" stroke="#b59b65" strokeWidth="0.8" />
            <path
              d="M6 21 C7 14 9 10 12 10 C15 10 17 14 18 21 Z"
              fill="#e8d6cf"
              stroke="#b59b65"
              strokeWidth="0.8"
            />
            <circle cx="12" cy="24" r="1.8" fill="#50202c" fillOpacity="0.65" />
          </svg>
        );
      case 'kalash':
        return (
          <svg key={key} width="28" height="32" viewBox="0 0 28 32" fill="none" aria-hidden="true">
            <path d="M14 4 C16 7 16 10 14 12 C12 10 12 7 14 4Z" fill="#b59b65" fillOpacity="0.6" />
            <path d="M10 12 C7 8 4 9 4 12" stroke="#6b7759" strokeWidth="0.7" />
            <path d="M18 12 C21 8 24 9 24 12" stroke="#6b7759" strokeWidth="0.7" />
            <path
              d="M7 15 C9 12 19 12 21 15 C22 22 18 27 14 27 C10 27 6 22 7 15Z"
              fill="#fffaf2"
              stroke="#b59b65"
              strokeWidth="0.85"
            />
            <circle cx="14" cy="20" r="1.5" fill="#50202c" fillOpacity="0.55" />
          </svg>
        );
      case 'diamond':
      default:
        return (
          <svg key={key} width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M9 1 L17 9 L9 17 L1 9 Z" stroke="#b59b65" strokeWidth="0.8" fill="#fffaf2" />
            <circle cx="9" cy="9" r="1.8" fill="#50202c" fillOpacity="0.55" />
          </svg>
        );
    }
  };

  const sequence: Array<'lotus' | 'paisley' | 'bell' | 'kalash' | 'diamond'> = [
    'bell',
    'diamond',
    'lotus',
    'paisley',
    'diamond',
    'kalash',
    'lotus',
    'bell',
    'diamond',
  ];

  const Rail = ({ side }: { side: 'left' | 'right' }) => (
    <div
      className={`sticky top-28 h-[calc(100vh-9rem)] w-10 flex flex-col items-center justify-between pointer-events-none select-none opacity-65 ${
        side === 'left' ? 'ml-4 2xl:ml-7' : 'mr-4 2xl:mr-7'
      }`}
      aria-hidden="true"
    >
      {/* Top tiny hairline anchor */}
      <div className="w-px h-8 bg-gradient-to-b from-transparent to-gold/70" />
      {sequence.map((kind, i) => (
        <React.Fragment key={`${side}-${i}`}>
          <div className={kind === 'bell' ? (side === 'left' ? 'animate-sway' : 'animate-sway-alt') : ''}>
            {renderMotif(`${side}-m-${i}`, kind)}
          </div>
          {i < sequence.length - 1 && (
            <div className="w-px flex-1 max-h-12 bg-gold/30 my-1" />
          )}
        </React.Fragment>
      ))}
      {/* Bottom tiny hairline anchor */}
      <div className="w-px h-8 bg-gradient-to-t from-transparent to-gold/70" />
    </div>
  );

  return (
    <div
      className="hidden xl:flex pointer-events-none absolute inset-0 justify-between z-20"
      aria-hidden="true"
    >
      <Rail side="left" />
      <Rail side="right" />
    </div>
  );
}

/**
 * Sparse, tasteful drifting rose & marigold petals to add gentle celebration motion.
 */
export function FloatingPetals({ count = 12 }: { count?: number }) {
  const petals = React.useMemo(() => {
    const colors = ['#d9943d', '#e8b6a8', '#c97d72', '#edd4a2', '#f0dcd4'];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${6 + ((i * 83) % 88)}%`,
      size: 7 + ((i * 5) % 8),
      dur: `${12 + ((i * 3) % 9)}s`,
      delay: `${-((i * 2.1) % 14)}s`,
      drift: `${i % 2 === 0 ? 34 : -28}px`,
      rot: `${180 + ((i * 45) % 240)}deg`,
      color: colors[i % colors.length],
    }));
  }, [count]);

  return (
    <div
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-[2]"
      aria-hidden="true"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="absolute -top-6 animate-petal-fall"
          style={
            {
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size * 1.35}px`,
              borderRadius: '60% 40% 55% 45% / 75% 65% 35% 25%',
              backgroundColor: p.color,
              opacity: 0.65,
              '--petal-dur': p.dur,
              '--petal-delay': p.delay,
              '--petal-drift': p.drift,
              '--petal-rot': p.rot,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/**
 * Bespoke fine-art SVG illustration of a traditional bridal doli/palanquin adorned
 * with maroon silk drapery, gold tassels, jasmine strands, and morning sunlight
 * for the Vidai ceremony event card.
 */
export function VidaiArt({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative w-full h-full flex items-center justify-center bg-[#f7f1e9] overflow-hidden ${className}`}
    >
      {/* Gentle sunrise glow behind the doli */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 46%, rgba(232,199,153,0.42) 0%, rgba(232,214,207,0.3) 42%, rgba(247,241,233,0.98) 76%)',
        }}
      />

      <svg
        viewBox="0 0 440 340"
        className="relative z-10 w-[92%] h-[92%]"
        fill="none"
        role="img"
        aria-label="Decorated traditional bridal doli palanquin surrounded by blush rose petals"
      >
        {/* Subtle decorative dawn arch */}
        <path
          d="M70 280 C70 120 370 120 370 280"
          stroke="#d9cab8"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <path d="M98 280 C98 148 342 148 342 280" stroke="#b59b65" strokeWidth="0.7" strokeOpacity="0.6" />

        {/* Horizontal carrying pole */}
        <rect x="34" y="182" width="372" height="10" rx="5" fill="#9c7e49" stroke="#6f552a" strokeWidth="0.9" />
        <circle cx="38" cy="187" r="7" fill="#b59b65" stroke="#6f552a" strokeWidth="0.9" />
        <circle cx="402" cy="187" r="7" fill="#b59b65" stroke="#6f552a" strokeWidth="0.9" />

        {/* Hanging jasmine garlands on pole ends */}
        {[66, 374].map((px) => (
          <g key={`pol-${px}`} className={px < 200 ? 'animate-sway' : 'animate-sway-alt'}>
            <line x1={px} y1="192" x2={px} y2="236" stroke="#b59b65" strokeWidth="0.8" />
            <circle cx={px} cy="204" r="3.4" fill="#fffaf2" stroke="#d9cab8" strokeWidth="0.7" />
            <circle cx={px} cy="214" r="3.4" fill="#fffaf2" stroke="#d9cab8" strokeWidth="0.7" />
            <circle cx={px} cy="226" r="4.5" fill="#d9943d" />
            <circle cx={px} cy="236" r="2.4" fill="#50202c" />
          </g>
        ))}

        {/* Doli dome roof */}
        <path
          d="M128 118 C134 72 178 46 220 42 C262 46 306 72 312 118 Z"
          fill="#632636"
          stroke="#b59b65"
          strokeWidth="1.2"
        />
        {/* Golden crest finial (kalash top) */}
        <circle cx="220" cy="36" r="6" fill="#b59b65" stroke="#7e6132" strokeWidth="0.9" />
        <path d="M220 20 C223 25 223 29 220 32 C217 29 217 25 220 20Z" fill="#d9be83" />
        {/* Roof gold scalloped trim */}
        <path
          d="M124 118 L316 118"
          stroke="#b59b65"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M128 124 Q146 138 164 124 Q182 138 200 124 Q218 138 236 124 Q254 138 272 124 Q290 138 308 124"
          stroke="#d9be83"
          strokeWidth="1.2"
          fill="#50202c"
          fillOpacity="0.88"
        />

        {/* Doli body cabin */}
        <rect
          x="136"
          y="124"
          width="168"
          height="118"
          fill="#f2e6da"
          stroke="#b59b65"
          strokeWidth="1.2"
        />
        {/* Silk maroon parted curtains */}
        <path
          d="M136 124 L208 124 C194 166 178 204 148 242 L136 242 Z"
          fill="#632636"
          fillOpacity="0.92"
        />
        <path
          d="M304 124 L232 124 C246 166 262 204 292 242 L304 242 Z"
          fill="#632636"
          fillOpacity="0.92"
        />
        {/* Soft warm glow inside cabin */}
        <ellipse cx="220" cy="186" rx="34" ry="44" fill="#f1cfa0" fillOpacity="0.45" />
        {/* Gold curtain tiebacks */}
        <path d="M148 192 Q168 188 180 198" stroke="#d9be83" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M292 192 Q272 188 260 198" stroke="#d9be83" strokeWidth="1.6" strokeLinecap="round" />

        {/* Floral marigold & rose toran across roof edge */}
        {[142, 166, 190, 214, 238, 262, 286].map((fx, fi) => (
          <circle
            key={`fl-${fx}`}
            cx={fx}
            cy={118}
            r={fi % 2 === 0 ? 5.5 : 4.5}
            fill={fi % 3 === 0 ? '#d9943d' : fi % 3 === 1 ? '#e8b6a8' : '#fffaf2'}
            stroke="#b59b65"
            strokeWidth="0.6"
          />
        ))}

        {/* Doli base platform */}
        <path d="M118 242 L322 242 L308 260 L132 260 Z" fill="#b59b65" stroke="#7e6132" strokeWidth="1" />
        <path d="M146 260 L146 276" stroke="#7e6132" strokeWidth="3" strokeLinecap="round" />
        <path d="M294 260 L294 276" stroke="#7e6132" strokeWidth="3" strokeLinecap="round" />

        {/* Gentle ground shadow */}
        <ellipse cx="220" cy="284" rx="118" ry="9" fill="#50202c" fillOpacity="0.09" />

        {/* Scattered blush & marigold petals */}
        {[
          [94, 268, '#d9943d'],
          [116, 282, '#c97d72'],
          [168, 294, '#e8b6a8'],
          [264, 290, '#d9943d'],
          [326, 276, '#c97d72'],
          [348, 264, '#e8b6a8'],
          [104, 152, '#e8b6a8'],
          [332, 144, '#d9943d'],
          [82, 224, '#c97d72'],
          [362, 222, '#e8b6a8'],
        ].map(([cx, cy, color], idx) => (
          <ellipse
            key={`pt-${idx}`}
            cx={cx as number}
            cy={cy as number}
            rx="5"
            ry="2.6"
            fill={color as string}
            fillOpacity="0.72"
            transform={`rotate(${idx * 28} ${cx} ${cy})`}
          />
        ))}
      </svg>
    </div>
  );
}

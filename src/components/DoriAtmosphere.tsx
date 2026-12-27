import React, { useEffect, useRef, useState } from 'react';

/**
 * Smoothly tracks normalized visibility/scroll progress (0..1) for a section
 * without causing layout thrash, honoring prefers-reduced-motion.
 */
export function useScrollProgress(
  ref: React.RefObject<HTMLElement | null>,
  options?: { startOffset?: number; endOffset?: number }
): number {
  const startOffset = options?.startOffset ?? 0.92;
  const endOffset = options?.endOffset ?? 0.35;
  const [progress, setProgress] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 1;
    }
    return 0;
  });

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    let maxReached = 0;

    const update = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const triggerStart = vh * startOffset;
      const triggerEnd = vh * endOffset;
      const raw = (triggerStart - rect.top) / Math.max(1, triggerStart - triggerEnd);
      const clamped = Math.min(1, Math.max(0, raw));
      // Smoothly latch forward progress so text stays readable once opened
      maxReached = Math.max(maxReached, clamped);
      setProgress(maxReached);
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ref, startOffset, endOffset]);

  return progress;
}

/**
 * Botanical peony & marigold SVG spray inspired by Dori's swaying corner florals.
 */
export const PeonySpraySvg: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 180 240"
    className={className}
    aria-hidden="true"
  >
    {/* Stems */}
    <path
      d="M14 230 C20 165, 34 115, 68 72 C92 42, 128 28, 166 20"
      stroke="#8F9E74"
      strokeWidth="2.4"
      fill="none"
    />
    <path
      d="M36 146 C64 138, 86 122, 108 102"
      stroke="#8F9E74"
      strokeWidth="1.8"
      fill="none"
    />
    {/* Botanical leaves */}
    <ellipse cx="48" cy="176" rx="18" ry="7" transform="rotate(-38 48 176)" fill="#89A47C" opacity="0.72" />
    <ellipse cx="94" cy="112" rx="16" ry="6.5" transform="rotate(24 94 112)" fill="#7A9670" opacity="0.78" />
    <ellipse cx="128" cy="52" rx="15" ry="6" transform="rotate(-16 128 52)" fill="#89A47C" opacity="0.75" />
    <ellipse cx="32" cy="96" rx="14" ry="6" transform="rotate(-68 32 96)" fill="#7A9670" opacity="0.7" />
    {/* Main layered blush peony */}
    <g transform="translate(68, 72)">
      <circle cx="0" cy="0" r="30" fill="#E3979E" opacity="0.82" />
      <circle cx="-10" cy="-6" r="20" fill="#F2B9B7" opacity="0.9" />
      <circle cx="10" cy="5" r="18" fill="#D57A86" opacity="0.85" />
      <circle cx="-2" cy="3" r="14" fill="#FADAD4" opacity="0.92" />
      <circle cx="0" cy="0" r="6" fill="#E4A847" />
      <circle cx="-4" cy="-3" r="2" fill="#FFF3C4" />
      <circle cx="4" cy="2" r="2" fill="#FFF3C4" />
    </g>
    {/* Secondary rose bud */}
    <g transform="translate(116, 44)">
      <circle cx="0" cy="0" r="16" fill="#DF8791" opacity="0.85" />
      <circle cx="-4" cy="-3" r="10" fill="#F6C8C3" />
      <circle cx="0" cy="0" r="4" fill="#E4A847" />
    </g>
    {/* Marigold accent bloom */}
    <g transform="translate(36, 136)">
      <circle cx="0" cy="0" r="14" fill="#F0AD5A" opacity="0.88" />
      <circle cx="0" cy="0" r="8" fill="#F8D286" />
      <circle cx="0" cy="0" r="3.5" fill="#B45309" />
    </g>
  </svg>
);

/**
 * 3D Perspective flapping silk butterfly from Dori's celebrations atmosphere.
 */
const SilkButterfly: React.FC<{
  top: string;
  side: 'left' | 'right';
  phase: string;
}> = ({ top, side, phase }) => (
  <div
    className="dori-butterfly hidden sm:flex items-center justify-center w-11 h-9 z-10"
    style={
      {
        top,
        [side]: '3%',
        '--phase': phase,
      } as React.CSSProperties
    }
    aria-hidden="true"
  >
    {/* Left flapping wing */}
    <svg viewBox="0 0 28 36" className="w-1/2 h-full dori-wing-left">
      <path
        d="M26 17 C18 3, 4 2, 3 12 C2 19, 12 22, 26 20 C16 23, 7 28, 11 33 C15 37, 23 30, 26 21 Z"
        fill="rgba(222, 139, 165, 0.78)"
        stroke="#C49A45"
        strokeWidth="0.9"
      />
    </svg>
    {/* Body */}
    <span className="w-0.5 h-5 rounded-full bg-[#99724C] shrink-0" />
    {/* Right flapping wing */}
    <svg viewBox="0 0 28 36" className="w-1/2 h-full dori-wing-right">
      <path
        d="M26 17 C18 3, 4 2, 3 12 C2 19, 12 22, 26 20 C16 23, 7 28, 11 33 C15 37, 23 30, 26 21 Z"
        fill="rgba(222, 139, 165, 0.78)"
        stroke="#C49A45"
        strokeWidth="0.9"
      />
    </svg>
  </div>
);

/**
 * Ambient chapter atmosphere: swaying corner blossoms, drifting petals & golden motes,
 * and optional flapping silk butterflies.
 */
export const AtmosphereLayer: React.FC<{
  showButterflies?: boolean;
  density?: 'soft' | 'festive';
}> = ({ showButterflies = false, density = 'soft' }) => {
  const particleCount = density === 'festive' ? 12 : 7;

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Left & Right Swaying Floral Sprays */}
      <div
        className="dori-blossom hidden sm:block absolute -left-8 top-4 w-32 md:w-44 opacity-65"
        style={{ '--phase': '0s' } as React.CSSProperties}
      >
        <PeonySpraySvg className="w-full h-auto" />
      </div>
      <div
        className="dori-blossom-east hidden sm:block absolute -right-8 bottom-8 w-32 md:w-44 opacity-60"
        style={{ '--phase': '-2.1s' } as React.CSSProperties}
      >
        <PeonySpraySvg className="w-full h-auto" />
      </div>

      {/* Flapping Silk Butterflies */}
      {showButterflies && (
        <>
          <SilkButterfly top="22%" side="right" phase="-0.6s" />
          <SilkButterfly top="64%" side="left" phase="-3.1s" />
        </>
      )}

      {/* Drifting Rose Petals & Golden Dust Motes */}
      {Array.from({ length: particleCount }).map((_, idx) => {
        const isMote = idx % 2 === 1;
        const leftPct = idx % 2 === 0 ? `${3 + ((idx * 11) % 14)}%` : `${83 + ((idx * 7) % 14)}%`;
        const topPct = `${8 + ((idx * 17) % 78)}%`;
        const size = isMote ? 5 + (idx % 4) : 9 + (idx % 5);
        return (
          <i
            key={idx}
            className={isMote ? 'dori-mote' : 'dori-flake'}
            style={
              {
                left: leftPct,
                top: topPct,
                width: `${size}px`,
                height: `${isMote ? size : Math.round(size * 0.65)}px`,
                '--period': `${8.5 + (idx % 5) * 1.4}s`,
                '--phase': `${-(idx * 1.35)}s`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );
};

/**
 * Full-screen HTML5 Canvas particle renderer for twinkling 4-point star sparks
 * and curved blush/gold petals (from Dori's satin ribbon opening).
 */
export const SparklePetalsCanvas: React.FC<{
  burstTrigger?: number;
  className?: string;
}> = ({ burstTrigger = 0, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstStartRef = useRef<number>(0);

  useEffect(() => {
    if (burstTrigger > 0) {
      burstStartRef.current = performance.now();
    }
  }, [burstTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const lights: Array<[number, number]> = [
      [0.06, 0.24],
      [0.49, 0.09],
      [0.4, 0.14],
      [0.12, 0.08],
      [0.91, 0.16],
      [0.94, 0.42],
      [0.86, 0.88],
      [0.36, 0.92],
      [0.17, 0.89],
      [0.11, 0.71],
      [0.22, 0.79],
      [0.79, 0.83],
      [0.87, 0.68],
      [0.64, 0.82],
      [0.68, 0.08],
    ];
    const sparkPath = new Path2D(
      'M-1 0 Q-.09 -.08 0 -1.3 Q.04 -.1 1 0 Q.1 .05 0 1.3 Q-.04 .1 -1 0'
    );
    const petalPath = new Path2D(
      'M-1 0 Q-.6 -.65 .16 -.66 Q1.18 -.57 .92 .26 Q.59 .86 -.47 .47 Z'
    );
    const palette = ['#fff1d7', '#f5a8ad', '#d9869c', '#b16b99'];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    const draw = (now: number) => {
      const t = now * 0.001;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Twinkling 4-point star sparks
      lights.forEach(([lx, ly], i) => {
        const flicker = Math.pow(Math.max(0, Math.cos(t * 2.3 + i * 4.18)), 14);
        if (flicker < 0.02) return;
        ctx.save();
        ctx.translate(lx * w, ly * h);
        ctx.rotate(0.18 * Math.sin(i + t));
        const s = Math.max(8, w * 0.018) * flicker;
        ctx.scale(s, s);
        ctx.globalAlpha = flicker * 0.9;
        ctx.fillStyle = '#fffdf3';
        ctx.fill(sparkPath);
        ctx.restore();
      });

      // Ambient drifting petals
      for (let i = 0; i < 18; i++) {
        const q = (i * 0.619 + t / (10 + (i % 6))) % 1;
        const side = i % 2 ? -1 : 1;
        const x = 0.5 + side * (0.28 + 0.16 * Math.sin(i * 9 + q * 6.1));
        const y = q * 1.12 - 0.06;
        const r = Math.max(5, w * (0.007 + 0.002 * (i % 4)));
        ctx.save();
        ctx.translate(x * w, y * h);
        ctx.rotate(q * 12 + i);
        ctx.scale(r, r * Math.cos(q * 14 + i));
        ctx.globalAlpha = Math.sin(Math.PI * q) * 0.68;
        ctx.fillStyle = palette[i % 4];
        ctx.fill(petalPath);
        ctx.restore();
      }

      // Celebratory petal burst when ribbon unties
      if (burstStartRef.current > 0) {
        const elapsed = (now - burstStartRef.current) / 2200;
        if (elapsed >= 0 && elapsed <= 1) {
          for (let i = 0; i < 24; i++) {
            const side = i % 2 ? -1 : 1;
            const bx = 0.5 + side * elapsed * (0.42 + 0.15 * Math.cos(i * 2.1));
            const by = 0.52 - elapsed * (0.95 + 0.12 * (i % 5)) + elapsed * elapsed * 1.35;
            const r = Math.max(7, w * (0.009 + 0.003 * (i % 4)));
            ctx.save();
            ctx.translate(bx * w, by * h);
            ctx.rotate(elapsed * 16 + i);
            ctx.scale(r, r * Math.cos(elapsed * 12 + i));
            ctx.globalAlpha = Math.sin(Math.PI * elapsed) * 0.9;
            ctx.fillStyle = palette[i % 4];
            ctx.fill(petalPath);
            ctx.restore();
          }
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
};

/**
 * Fine line-art Lord Ganesha emblem with royal crown matching the reference layout.
 */
export const GaneshaLineCrest: React.FC<{ className?: string }> = ({
  className = 'w-11 h-11 text-[#6D2543]',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Royal three-peaked mukut (crown) */}
    <path d="M22 20 L25 11 L32 15 L39 11 L42 20 Z" />
    <circle cx="32" cy="8" r="1.5" fill="currentColor" stroke="none" />
    <path d="M20 22 H44" />
    {/* Ears */}
    <path d="M21 24 C12 22, 10 34, 17 40 C20 42, 23 39, 24 35" />
    <path d="M43 24 C52 22, 54 34, 47 40 C44 42, 41 39, 40 35" />
    {/* Forehead tilak & eyes */}
    <path d="M32 24 V28" />
    <path d="M24 29 Q27 27 29 29" />
    <path d="M35 29 Q37 27 40 29" />
    {/* Trunk */}
    <path d="M28 32 C28 40, 26 49, 34 52 C40 54, 43 49, 39 46 C36 44, 34 47, 36 49" />
    <path d="M24 35 C22 44, 24 55, 34 56" opacity="0.65" />
  </svg>
);

/**
 * Zardozi-inspired embroidered corner cascade: pink peonies, lavender wisteria,
 * ivory jasmine flowers, gold leaves, and luminous pearls.
 */
export const EmbroideredFloralCornerSvg: React.FC<{
  className?: string;
  flipX?: boolean;
}> = ({ className = '', flipX = false }) => (
  <svg
    viewBox="0 0 280 280"
    className={`${className} ${flipX ? 'scale-x-[-1]' : ''}`}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="embPeonyPink" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FDF0EF" />
        <stop offset="48%" stopColor="#E9B0B9" />
        <stop offset="100%" stopColor="#B86B7D" />
      </radialGradient>
      <radialGradient id="embLavender" cx="40%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#F5EBF8" />
        <stop offset="55%" stopColor="#C99ED2" />
        <stop offset="100%" stopColor="#8F6399" />
      </radialGradient>
      <radialGradient id="embPearl" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#F6E9D2" />
        <stop offset="100%" stopColor="#BD914D" />
      </radialGradient>
      <linearGradient id="embGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FBE7B0" />
        <stop offset="55%" stopColor="#C89B4B" />
        <stop offset="100%" stopColor="#8A6320" />
      </linearGradient>
    </defs>

    {/* Gold zari vines & stems */}
    <path d="M12 10 Q110 24, 218 14" stroke="url(#embGold)" strokeWidth="2.4" fill="none" />
    <path d="M16 14 Q28 115, 18 232" stroke="url(#embGold)" strokeWidth="2.4" fill="none" />
    <path d="M52 24 Q102 68, 134 148" stroke="url(#embGold)" strokeWidth="1.6" fill="none" />
    <path d="M24 68 Q62 118, 42 186" stroke="url(#embGold)" strokeWidth="1.5" fill="none" />

    {/* Sage & gold embroidered leaves */}
    <ellipse cx="145" cy="26" rx="22" ry="9" transform="rotate(14 145 26)" fill="#9AA378" stroke="#C89B4B" strokeWidth="1" />
    <ellipse cx="182" cy="40" rx="18" ry="7.5" transform="rotate(34 182 40)" fill="#B69F68" stroke="#8C672A" strokeWidth="0.9" />
    <ellipse cx="32" cy="144" rx="20" ry="8" transform="rotate(-76 32 144)" fill="#9AA378" stroke="#C89B4B" strokeWidth="1" />
    <ellipse cx="96" cy="52" rx="16" ry="6.5" transform="rotate(52 96 52)" fill="#8B986E" stroke="#C89B4B" strokeWidth="0.9" />

    {/* Trailing Lavender Wisteria Cascade */}
    {[
      [130, 88, 11],
      [122, 106, 10],
      [136, 112, 10],
      [125, 128, 9],
      [137, 134, 8.5],
      [128, 149, 7.5],
      [135, 164, 6.5],
      [131, 178, 5],
    ].map(([cx, cy, r], i) => (
      <ellipse
        key={`wis-${i}`}
        cx={cx}
        cy={cy}
        rx={r * 0.78}
        ry={r}
        fill="url(#embLavender)"
        stroke="#7E5288"
        strokeWidth="0.6"
      />
    ))}

    {/* Main Embroidered Pink Peony Bloom */}
    <g transform="translate(68, 66)">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <ellipse
          key={`p1-${deg}`}
          cx="0"
          cy="-28"
          rx="18"
          ry="24"
          transform={`rotate(${deg})`}
          fill="url(#embPeonyPink)"
          stroke="#AC6173"
          strokeWidth="0.8"
        />
      ))}
      {[20, 80, 140, 200, 260, 320].map((deg) => (
        <ellipse
          key={`p2-${deg}`}
          cx="0"
          cy="-16"
          rx="13"
          ry="16"
          transform={`rotate(${deg})`}
          fill="#F5CDD2"
          stroke="#B86B7D"
          strokeWidth="0.7"
        />
      ))}
      <circle cx="0" cy="0" r="12" fill="url(#embGold)" />
      <circle cx="-4" cy="-3" r="2.2" fill="#FFF9E5" />
      <circle cx="4" cy="-2" r="2.2" fill="#FFF9E5" />
      <circle cx="0" cy="4" r="2.2" fill="#FFF9E5" />
    </g>

    {/* Cream Jasmine 5-petal Flowers */}
    {[
      [158, 58, 0.95],
      [96, 128, 0.85],
      [28, 178, 0.8],
    ].map(([tx, ty, sc], idx) => (
      <g key={`jas-${idx}`} transform={`translate(${tx}, ${ty}) scale(${sc})`}>
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-11"
            rx="5.5"
            ry="10.5"
            transform={`rotate(${deg})`}
            fill="#FAF1E4"
            stroke="#C9A263"
            strokeWidth="0.7"
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="url(#embGold)" />
      </g>
    ))}

    {/* Scattered Pearl Drops */}
    {[
      [204, 26, 4.8],
      [226, 36, 3.8],
      [172, 86, 4.2],
      [108, 168, 3.6],
      [48, 212, 4.4],
      [26, 242, 3.5],
      [74, 186, 3.8],
    ].map(([cx, cy, r], i) => (
      <circle
        key={`prl-${i}`}
        cx={cx}
        cy={cy}
        r={r}
        fill="url(#embPearl)"
      />
    ))}
  </svg>
);

/**
 * Embroidered bottom peony garden & facing royal crested birds matching the reference image.
 */
export const EmbroideredBirdGardenFooterSvg: React.FC<{
  className?: string;
}> = ({ className = '' }) => (
  <svg
    viewBox="0 0 960 210"
    preserveAspectRatio="xMidYMax slice"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="footPeony" cx="42%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FDF2F0" />
        <stop offset="50%" stopColor="#EBB4BC" />
        <stop offset="100%" stopColor="#B86B7D" />
      </radialGradient>
      <radialGradient id="footPearl" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#F6E9D2" />
        <stop offset="100%" stopColor="#BC8F4A" />
      </radialGradient>
      <linearGradient id="birdBody" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#D67EA6" />
        <stop offset="52%" stopColor="#A95C96" />
        <stop offset="100%" stopColor="#657B8C" />
      </linearGradient>
      <linearGradient id="footGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FBE7B0" />
        <stop offset="55%" stopColor="#C89B4B" />
        <stop offset="100%" stopColor="#855E1C" />
      </linearGradient>
    </defs>

    {/* Gold Floral Stems & Foliage */}
    <path d="M220 198 Q360 120, 480 148 Q600 120, 740 198" stroke="url(#footGold)" strokeWidth="2.2" fill="none" />
    <path d="M60 196 Q150 112, 235 162" stroke="url(#footGold)" strokeWidth="2" fill="none" />
    <path d="M900 196 Q810 112, 725 162" stroke="url(#footGold)" strokeWidth="2" fill="none" />

    {[
      [185, 138, -32],
      [258, 128, 22],
      [395, 132, -26],
      [565, 132, 26],
      [702, 128, -22],
      [775, 138, 32],
    ].map(([cx, cy, rot], idx) => (
      <ellipse
        key={`fl-${idx}`}
        cx={cx}
        cy={cy}
        rx="20"
        ry="8"
        transform={`rotate(${rot} ${cx} ${cy})`}
        fill="#98A278"
        stroke="#C89B4B"
        strokeWidth="1"
      />
    ))}

    {/* Left Royal Crested Bird facing inward */}
    <g transform="translate(310, 62)">
      {/* Tail feathers */}
      <path d="M24 94 L-34 148 L-8 148 L36 102 Z" fill="url(#footGold)" opacity="0.88" />
      <path d="M18 92 L-50 138 L-28 146 L26 98 Z" fill="#A95C96" opacity="0.72" />
      {/* Body */}
      <path d="M12 88 C18 52, 46 34, 62 32 C68 48, 60 80, 32 104 Z" fill="url(#birdBody)" stroke="#C89B4B" strokeWidth="1" />
      {/* Wing */}
      <path d="M22 66 C34 52, 52 54, 48 80 C38 92, 22 92, 22 66 Z" fill="#687C8F" stroke="#F0D395" strokeWidth="1" />
      {/* Head & Crest */}
      <circle cx="62" cy="28" r="11" fill="#C9739D" />
      <path d="M71 26 L83 28 L72 32 Z" fill="#D4A449" />
      <circle cx="65" cy="26" r="1.8" fill="#2A1420" />
      {/* Royal Crown Plumes */}
      <path d="M60 17 L52 4 M63 17 L61 2 M66 18 L70 5" stroke="#D4A449" strokeWidth="1.4" />
      <circle cx="52" cy="4" r="2.2" fill="url(#footPearl)" />
      <circle cx="61" cy="2" r="2.2" fill="url(#footPearl)" />
      <circle cx="70" cy="5" r="2.2" fill="url(#footPearl)" />
    </g>

    {/* Right Royal Crested Bird facing inward */}
    <g transform="translate(650, 62) scale(-1, 1)">
      <path d="M24 94 L-34 148 L-8 148 L36 102 Z" fill="url(#footGold)" opacity="0.88" />
      <path d="M18 92 L-50 138 L-28 146 L26 98 Z" fill="#A95C96" opacity="0.72" />
      <path d="M12 88 C18 52, 46 34, 62 32 C68 48, 60 80, 32 104 Z" fill="url(#birdBody)" stroke="#C89B4B" strokeWidth="1" />
      <path d="M22 66 C34 52, 52 54, 48 80 C38 92, 22 92, 22 66 Z" fill="#687C8F" stroke="#F0D395" strokeWidth="1" />
      <circle cx="62" cy="28" r="11" fill="#C9739D" />
      <path d="M71 26 L83 28 L72 32 Z" fill="#D4A449" />
      <circle cx="65" cy="26" r="1.8" fill="#2A1420" />
      <path d="M60 17 L52 4 M63 17 L61 2 M66 18 L70 5" stroke="#D4A449" strokeWidth="1.4" />
      <circle cx="52" cy="4" r="2.2" fill="url(#footPearl)" />
      <circle cx="61" cy="2" r="2.2" fill="url(#footPearl)" />
      <circle cx="70" cy="5" r="2.2" fill="url(#footPearl)" />
    </g>

    {/* Three Lush Embroidered Bottom Peonies (Left, Center, Right) */}
    {[
      [135, 168, 1.05],
      [480, 174, 1.15],
      [825, 168, 1.05],
    ].map(([px, py, sc], idx) => (
      <g key={`fp-${idx}`} transform={`translate(${px}, ${py}) scale(${sc})`}>
        {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-28"
            rx="19"
            ry="25"
            transform={`rotate(${deg})`}
            fill="url(#footPeony)"
            stroke="#AC6173"
            strokeWidth="0.8"
          />
        ))}
        {[20, 92, 164, 236, 308].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-15"
            rx="13"
            ry="15"
            transform={`rotate(${deg})`}
            fill="#F6D1D6"
          />
        ))}
        <circle cx="0" cy="0" r="13" fill="url(#footGold)" />
        <circle cx="-4" cy="-3" r="2.2" fill="#FFF9E5" />
        <circle cx="4" cy="2" r="2.2" fill="#FFF9E5" />
      </g>
    ))}

    {/* Ivory Jasmine Blooms & Pearl Sprigs */}
    {[
      [62, 120, 0.9],
      [252, 168, 0.85],
      [708, 168, 0.85],
      [898, 120, 0.9],
    ].map(([jx, jy, sc], idx) => (
      <g key={`fj-${idx}`} transform={`translate(${jx}, ${jy}) scale(${sc})`}>
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-11"
            rx="5.5"
            ry="10.5"
            transform={`rotate(${deg})`}
            fill="#FAF1E4"
            stroke="#C9A263"
            strokeWidth="0.7"
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="url(#footGold)" />
      </g>
    ))}

    {/* Pearl Buds Around the Center */}
    {[
      [428, 108, 4],
      [452, 92, 4.5],
      [480, 100, 5],
      [508, 92, 4.5],
      [532, 108, 4],
      [115, 78, 4],
      [845, 78, 4],
      [182, 88, 3.5],
      [778, 88, 3.5],
    ].map(([cx, cy, r], i) => (
      <circle key={`fpr-${i}`} cx={cx} cy={cy} r={r} fill="url(#footPearl)" />
    ))}
  </svg>
);

/**
 * Cascading purple-lavender wisteria & cream blush rose corner garland
 * matching the golden-hour floral framing of the hero sky.
 */
export const WisteriaCornerGarlandSvg: React.FC<{
  className?: string;
  flipX?: boolean;
}> = ({ className = '', flipX = false }) => (
  <svg
    viewBox="0 0 280 340"
    className={className}
    style={flipX ? { transform: 'scaleX(-1)' } : undefined}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="wisBloom" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#F5E3F4" />
        <stop offset="55%" stopColor="#C893CB" />
        <stop offset="100%" stopColor="#945EA1" />
      </radialGradient>
      <radialGradient id="wisRose" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFF7F3" />
        <stop offset="60%" stopColor="#F3C9C0" />
        <stop offset="100%" stopColor="#D78E8B" />
      </radialGradient>
      <linearGradient id="wisLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#9DB274" />
        <stop offset="100%" stopColor="#5C7441" />
      </linearGradient>
    </defs>

    {/* Arching green vines */}
    <path
      d="M-6 4 C65 18, 128 12, 224 -2 M-4 32 C42 66, 74 118, 86 196 M8 14 C72 48, 122 86, 148 164 M-6 78 C24 128, 34 198, 28 286"
      stroke="#6C814A"
      strokeWidth="2.4"
      fill="none"
      strokeLinecap="round"
    />

    {/* Olive-sage foliage leaves */}
    {[
      [26, 20, -24, 1],
      [62, 16, 18, 0.9],
      [108, 18, -14, 0.95],
      [164, 14, 12, 0.85],
      [48, 56, 36, 0.9],
      [96, 62, -26, 0.85],
      [136, 78, 22, 0.8],
      [24, 118, -48, 0.9],
      [66, 134, 28, 0.82],
      [34, 192, -36, 0.85],
    ].map(([cx, cy, rot, sc], i) => (
      <ellipse
        key={`wl-${i}`}
        cx={cx}
        cy={cy}
        rx={17 * sc}
        ry={7 * sc}
        transform={`rotate(${rot} ${cx} ${cy})`}
        fill="url(#wisLeaf)"
        opacity="0.88"
      />
    ))}

    {/* Hanging Lavender Wisteria Racemes */}
    {[
      { x: 26, y: 84, count: 9, scale: 1.05 },
      { x: 74, y: 66, count: 8, scale: 0.96 },
      { x: 122, y: 42, count: 7, scale: 0.88 },
      { x: 170, y: 26, count: 5, scale: 0.78 },
      { x: 52, y: 152, count: 7, scale: 0.84 },
    ].map((cluster, ci) => (
      <g key={`wc-${ci}`} transform={`translate(${cluster.x}, ${cluster.y}) scale(${cluster.scale})`}>
        <path
          d={`M0 -14 L0 ${cluster.count * 17}`}
          stroke="#7E8D5B"
          strokeWidth="1.4"
          opacity="0.7"
        />
        {Array.from({ length: cluster.count }).map((_, bi) => {
          const factor = 1 - bi / (cluster.count + 2);
          const cy = bi * 16;
          const spread = 10 * factor;
          return (
            <g key={bi}>
              <circle
                cx={-spread}
                cy={cy}
                r={7.5 * factor + 2.5}
                fill="url(#wisBloom)"
                opacity={0.9 - bi * 0.04}
              />
              <circle
                cx={spread}
                cy={cy + 3}
                r={7.2 * factor + 2.5}
                fill="url(#wisBloom)"
                opacity={0.88 - bi * 0.04}
              />
              <circle
                cx={0}
                cy={cy + 5}
                r={8 * factor + 2.6}
                fill="#E8CBE9"
                opacity={0.92 - bi * 0.05}
              />
            </g>
          );
        })}
      </g>
    ))}

    {/* Cream & Blush English Garden Roses */}
    {[
      [34, 34, 24],
      [94, 28, 20],
      [146, 22, 16],
      [22, 92, 15],
    ].map(([rx, ry, r], idx) => (
      <g key={`wr-${idx}`} transform={`translate(${rx}, ${ry})`}>
        <circle cx="0" cy="0" r={r} fill="url(#wisRose)" opacity="0.95" />
        <circle cx={-r * 0.22} cy={-r * 0.14} r={r * 0.65} fill="#FFEFE8" opacity="0.88" />
        <circle cx={r * 0.16} cy={r * 0.12} r={r * 0.45} fill="#E7A5A1" opacity="0.65" />
        <circle cx="0" cy="0" r={r * 0.24} fill="#F7D6A4" opacity="0.8" />
      </g>
    ))}
  </svg>
);

/**
 * Delicate flying white dove silhouette matching the golden-hour sky motif.
 */
export const SkyDoveSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 64 44" className={className} aria-hidden="true">
    <path
      d="M8 28 C16 24, 23 20, 29 14 C25 6, 31 2, 36 8 C38 11, 39 14, 38 17 C44 13, 52 10, 58 12 C52 18, 45 21, 38 23 C41 28, 47 32, 54 34 C43 34, 34 31, 26 26 C19 29, 13 30, 8 28 Z"
      fill="#FFFDF9"
      stroke="#B58E7A"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    <path
      d="M36 9 C38 8, 40 9, 42 10 L38 12 Z"
      fill="#D4A67C"
    />
  </svg>
);



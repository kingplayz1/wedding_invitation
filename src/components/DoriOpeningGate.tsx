import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { GENERATED_ASSETS } from '../data/weddingData';
import {
  EmbroideredBirdGardenFooterSvg,
  EmbroideredFloralCornerSvg,
  GaneshaLineCrest,
  SparklePetalsCanvas,
} from './DoriAtmosphere';

interface DoriOpeningGateProps {
  brideName?: string;
  groomName?: string;
  weddingDateText: string;
  venueShortText: string;
  familyWelcome?: string;
  onUnlockMusicAndOpen: () => void;
  onStageChange?: (stage: 'sealed' | 'pulling' | 'parting' | 'done') => void;
  onComplete: () => void;
  onSkip: () => void;
}

/**
 * Full-page Lavender Silk & Mauve-Rose Ribbon ("Dori") Curtain matching reference design:
 * - Embroidered peonies, lavender wisteria, and pearl corners at top
 * - Ganesha crest -> "—— शुभ विवाह ——" -> upright serif Bride & script Groom -> Date ◆ Location
 * - Sculpted mauve-rose satin bow, double pearl garlands & swaying kundan kalira tassel
 * - "Pull the pearls" downward animated prompt + pull-out ribbon transition revealing the live Hero underneath
 */
export const DoriOpeningGate: React.FC<DoriOpeningGateProps> = ({
  brideName = 'Anita',
  groomName = 'Atul',
  weddingDateText,
  venueShortText,
  familyWelcome,
  onUnlockMusicAndOpen,
  onStageChange,
  onComplete,
  onSkip,
}) => {
  const [stage, setStage] = useState<'sealed' | 'pulling' | 'parting' | 'done'>(
    'sealed'
  );
  const [pullY, setPullY] = useState(0);
  const [pullX, setPullX] = useState(0);
  const [burstCount, setBurstCount] = useState(0);
  const startPosRef = useRef<{ x: number; y: number } | null>(null);
  const didDragRef = useRef(false);

  useEffect(() => {
    onStageChange?.(stage);
  }, [stage, onStageChange]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onStageChange?.('done');
        onSkip();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onSkip, onStageChange]);

  const triggerPullAndOpen = () => {
    if (stage !== 'sealed') return;
    setPullX(0);
    setPullY(0);
    setStage('pulling');
    setBurstCount((c) => c + 1);
    onUnlockMusicAndOpen();

    window.setTimeout(() => {
      setStage('parting');
    }, 640);

    window.setTimeout(() => {
      setStage('done');
      onComplete();
    }, 1820);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stage !== 'sealed') return;
    startPosRef.current = { x: e.clientX, y: e.clientY };
    didDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stage !== 'sealed' || !startPosRef.current) return;
    const dx = Math.abs(e.clientX - startPosRef.current.x);
    const dy = Math.max(0, e.clientY - startPosRef.current.y);
    if (dx > 6 || dy > 6) {
      didDragRef.current = true;
    }
    const clampedX = Math.min(85, dx);
    const clampedY = Math.min(60, dy);
    setPullX(clampedX);
    setPullY(clampedY);
    if (clampedX >= 44 || clampedY >= 36) {
      startPosRef.current = null;
      triggerPullAndOpen();
    }
  };

  const handlePointerUp = () => {
    if (stage !== 'sealed') return;
    if (startPosRef.current && !didDragRef.current) {
      startPosRef.current = null;
      triggerPullAndOpen();
      return;
    }
    startPosRef.current = null;
    setPullX(0);
    setPullY(0);
  };

  if (stage === 'done') {
    return null;
  }

  const isPulling = stage === 'pulling';
  const isParting = stage === 'parting';
  const ribbonPulled = isPulling || isParting;
  const pullProgress = Math.min(1, Math.max(pullX / 55, pullY / 40));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Opening Ribbon"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`fixed inset-0 z-50 overflow-hidden select-none ${
        isParting ? 'pointer-events-none' : ''
      }`}
      style={{ perspective: '1800px' }}
    >
      {/* Warm Sunlit Mist Veil Bridging Curtain Parting Directly Into the Live Main Page */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-[1000ms] ease-out ${
          isParting ? 'opacity-0' : 'opacity-90'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,238,204,0.82) 0%, rgba(251,246,238,0.55) 60%, rgba(251,246,238,0.2) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Left Woven Lavender-Lilac Raw Silk Panel */}
      <div
        className="dori-lavender-silk absolute inset-y-0 left-0 w-1/2 border-r border-white/45 transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] origin-left overflow-hidden"
        style={{
          boxShadow: 'inset -14px 0 36px rgba(72, 42, 74, 0.14)',
          transform: isParting
            ? 'translateX(-103%) rotateY(-36deg)'
            : 'translateX(0) rotateY(0deg)',
        }}
      >
        {/* Top-Left Embroidered Peony & Wisteria Cascade */}
        <EmbroideredFloralCornerSvg className="absolute -top-2 -left-2 w-40 sm:w-64 lg:w-72 opacity-95 pointer-events-none" />
      </div>

      {/* Right Woven Lavender-Lilac Raw Silk Panel */}
      <div
        className="dori-lavender-silk absolute inset-y-0 right-0 w-1/2 border-l border-white/45 transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] origin-right overflow-hidden"
        style={{
          boxShadow: 'inset 14px 0 36px rgba(72, 42, 74, 0.14)',
          transform: isParting
            ? 'translateX(103%) rotateY(36deg)'
            : 'translateX(0) rotateY(0deg)',
        }}
      >
        {/* Top-Right Embroidered Peony & Wisteria Cascade */}
        <EmbroideredFloralCornerSvg
          flipX
          className="absolute -top-2 -right-2 w-40 sm:w-64 lg:w-72 opacity-95 pointer-events-none"
        />
      </div>

      {/* Bottom Embroidered Floral Meadow & Facing Royal Birds */}
      <div
        className={`absolute inset-x-0 bottom-0 pointer-events-none z-10 transition-all duration-700 ${
          isParting ? 'opacity-0 translate-y-12' : 'opacity-100'
        }`}
      >
        <EmbroideredBirdGardenFooterSvg className="w-full max-w-4xl mx-auto h-28 sm:h-36 lg:h-40 object-bottom" />
      </div>

      {/* Canvas Glitter Sparks & Drifting Petals */}
      <SparklePetalsCanvas
        burstTrigger={burstCount}
        className="absolute inset-0 w-full h-full z-20"
      />

      {/* Main Centered Reference Composition */}
      <div className="relative z-30 h-full flex flex-col items-center justify-center px-4 text-center pb-14 sm:pb-20">
        {/* TOP TYPOGRAPHY STACK: Ganesha Crest -> शुभ विवाह -> Bride & Groom -> Date ◆ Place */}
        <div
          className={`space-y-1.5 sm:space-y-2 mb-3 sm:mb-4 transition-all duration-500 ${
            ribbonPulled ? 'opacity-0 -translate-y-4' : 'opacity-100'
          }`}
        >
          <GaneshaLineCrest className="w-10 h-10 sm:w-12 sm:h-12 mx-auto text-[#6B2742]" />

          <div className="flex items-center justify-center gap-3 text-sm sm:text-base font-medium text-[#6B2742]">
            <span className="h-px w-8 sm:w-12 bg-[#A87D42]/60" />
            <span>शुभ विवाह</span>
            <span className="h-px w-8 sm:w-12 bg-[#A87D42]/60" />
          </div>

          {familyWelcome && (
            <div className="font-display text-sm sm:text-base italic text-[#5B2E40]">
              {familyWelcome}
            </div>
          )}

          {/* Reference Bride (Upright Serif) & Groom (Flowing Script) */}
          <div className="leading-none pt-1">
            <div
              className="font-display font-normal text-[#3D1D2C] tracking-tight"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.35rem)' }}
            >
              {brideName}
            </div>
            <div className="font-display italic text-lg sm:text-xl text-[#9C7234] -my-0.5">
              &amp;
            </div>
            <div
              className="font-script text-[#83234B] leading-[1.05]"
              style={{ fontSize: 'clamp(2.75rem, 5.5vw, 4rem)' }}
            >
              {groomName}
            </div>
          </div>

          {/* Date ◆ Place cleanly above the ribbon */}
          <div className="pt-1 flex items-center justify-center gap-2.5 text-xs sm:text-sm font-display font-medium text-[#3D1D2C] tracking-wide">
            <span>{weddingDateText}</span>
            <span className="text-[#C49648] text-[10px]" aria-hidden="true">
              ◆
            </span>
            <span>{venueShortText}</span>
          </div>
        </div>

        {/* CENTER RIBBON BAND + DOUBLE PEARL GARLANDS + MAUVE BOW + KALIRA */}
        <div
          role="button"
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              triggerPullAndOpen();
            }
          }}
          aria-label="Pull the pearls or tap ribbon to open wedding invitation"
          className="relative w-full flex flex-col items-center cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-[#742848] touch-none"
        >
          {/* Full-width Horizontal Mauve-Rose Satin Ribbon */}
          <div
            className="absolute inset-x-0 top-[26%] h-9 sm:h-12 flex pointer-events-none"
            aria-hidden="true"
          >
            <div
              className="w-1/2 h-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                background:
                  'linear-gradient(180deg, #59263c 0%, #995571 14%, #e9c2d0 38%, #bc7692 66%, #88435f 90%, #4b1d30 100%)',
                boxShadow: '0 8px 18px rgba(72, 26, 46, 0.25)',
                transform: ribbonPulled
                  ? 'translateX(-115%) scaleY(0.84)'
                  : `translateX(${(-pullX * 0.65).toFixed(1)}px)`,
                opacity: ribbonPulled ? 0 : 1,
              }}
            />
            <div
              className="w-1/2 h-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                background:
                  'linear-gradient(180deg, #59263c 0%, #995571 14%, #e9c2d0 38%, #bc7692 66%, #88435f 90%, #4b1d30 100%)',
                boxShadow: '0 8px 18px rgba(72, 26, 46, 0.25)',
                transform: ribbonPulled
                  ? 'translateX(115%) scaleY(0.84)'
                  : `translateX(${(pullX * 0.65).toFixed(1)}px)`,
                opacity: ribbonPulled ? 0 : 1,
              }}
            />
          </div>

          {/* Double Draped Pearl Garlands */}
          <div
            className="absolute inset-x-0 top-[34%] flex pointer-events-none"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 500 110"
              preserveAspectRatio="none"
              className="w-1/2 h-20 sm:h-24 transition-all duration-700"
              style={{
                transform: isParting
                  ? 'translateX(-105%)'
                  : `translateY(${(pullY * 0.3).toFixed(1)}px)`,
                opacity: isParting ? 0 : 1,
              }}
            >
              <path d="M0 10 Q 210 92, 500 6" fill="none" stroke="#DFC493" strokeWidth="1.2" />
              <path d="M0 36 Q 230 108, 500 14" fill="none" stroke="#DFC493" strokeWidth="1" />
              {Array.from({ length: 20 }).map((_, i) => {
                const t = i / 19;
                const x = t * 500;
                const y = (1 - t) * (1 - t) * 10 + 2 * (1 - t) * t * 92 + t * t * 6;
                return <circle key={`gl1-${i}`} cx={x} cy={y} r="4" fill="#FFF7E7" stroke="#BA8D4B" strokeWidth="0.7" />;
              })}
              {Array.from({ length: 24 }).map((_, i) => {
                const t = i / 23;
                const x = t * 500;
                const y = (1 - t) * (1 - t) * 36 + 2 * (1 - t) * t * 108 + t * t * 14;
                return <circle key={`gl2-${i}`} cx={x} cy={y} r="2.9" fill="#FFF7E7" stroke="#BA8D4B" strokeWidth="0.6" />;
              })}
            </svg>
            <svg
              viewBox="0 0 500 110"
              preserveAspectRatio="none"
              className="w-1/2 h-20 sm:h-24 transition-all duration-700"
              style={{
                transform: isParting
                  ? 'translateX(105%)'
                  : `translateY(${(pullY * 0.3).toFixed(1)}px)`,
                opacity: isParting ? 0 : 1,
              }}
            >
              <path d="M0 6 Q 290 92, 500 10" fill="none" stroke="#DFC493" strokeWidth="1.2" />
              <path d="M0 14 Q 270 108, 500 36" fill="none" stroke="#DFC493" strokeWidth="1" />
              {Array.from({ length: 20 }).map((_, i) => {
                const t = i / 19;
                const x = t * 500;
                const y = (1 - t) * (1 - t) * 6 + 2 * (1 - t) * t * 92 + t * t * 10;
                return <circle key={`gr1-${i}`} cx={x} cy={y} r="4" fill="#FFF7E7" stroke="#BA8D4B" strokeWidth="0.7" />;
              })}
              {Array.from({ length: 24 }).map((_, i) => {
                const t = i / 23;
                const x = t * 500;
                const y = (1 - t) * (1 - t) * 14 + 2 * (1 - t) * t * 108 + t * t * 36;
                return <circle key={`gr2-${i}`} cx={x} cy={y} r="2.9" fill="#FFF7E7" stroke="#BA8D4B" strokeWidth="0.6" />;
              })}
            </svg>
          </div>

          {/* Sculpted 3D Mauve-Rose Satin Bow + Kundan Pearl Kalira */}
          <svg
            viewBox="0 0 380 265"
            className="relative z-10 w-56 sm:w-68 h-auto drop-shadow-[0_14px_22px_rgba(68,26,46,0.34)] overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="satinLoopL" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7C3F59" />
                <stop offset="28%" stopColor="#EBC5D3" />
                <stop offset="52%" stopColor="#AA5F7C" />
                <stop offset="78%" stopColor="#D89FB5" />
                <stop offset="100%" stopColor="#5D243C" />
              </linearGradient>
              <linearGradient id="satinLoopR" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#7C3F59" />
                <stop offset="28%" stopColor="#EBC5D3" />
                <stop offset="52%" stopColor="#AA5F7C" />
                <stop offset="78%" stopColor="#D89FB5" />
                <stop offset="100%" stopColor="#5D243C" />
              </linearGradient>
              <linearGradient id="satinFoldInner" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#46162B" />
                <stop offset="55%" stopColor="#8A4461" />
                <stop offset="100%" stopColor="#5D243C" />
              </linearGradient>
              <linearGradient id="satinTail" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6D2D48" />
                <stop offset="40%" stopColor="#D59BB1" />
                <stop offset="75%" stopColor="#9D5370" />
                <stop offset="100%" stopColor="#6A2B45" />
              </linearGradient>
              <linearGradient id="satinKnot" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6D2B46" />
                <stop offset="35%" stopColor="#F0CEDB" />
                <stop offset="68%" stopColor="#9E5573" />
                <stop offset="100%" stopColor="#581F36" />
              </linearGradient>
              <linearGradient id="kundanGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF2BF" />
                <stop offset="45%" stopColor="#D4A449" />
                <stop offset="100%" stopColor="#8C6219" />
              </linearGradient>
            </defs>

            {/* Left Half of Bow & Tail */}
            <g
              className="transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: ribbonPulled
                  ? 'translate(-150px, 16px) rotate(-14deg) scale(0.92)'
                  : `translate(${(-pullX * 0.7).toFixed(1)}px, 0px) rotate(${(
                      -pullProgress * 6
                    ).toFixed(1)}deg)`,
                opacity: ribbonPulled ? 0 : 1,
                transformOrigin: '190px 80px',
              }}
            >
              <path
                d="M174 90 C152 128, 114 195, 86 242 L126 226 L142 252 C164 204, 180 142, 186 98 Z"
                fill="url(#satinTail)"
                stroke="#5A2038"
                strokeWidth="0.9"
              />
              <path
                d="M176 100 C158 140, 134 196, 124 224"
                stroke="rgba(255,232,240,0.55)"
                strokeWidth="3"
                fill="none"
              />
              <path
                d="M176 68 C126 18, 52 10, 42 68 C36 112, 92 138, 174 90 Z"
                fill="url(#satinLoopL)"
                stroke="#63263F"
                strokeWidth="1"
              />
              <path
                d="M168 76 C122 44, 74 46, 68 76 C66 96, 108 106, 168 84 Z"
                fill="url(#satinFoldInner)"
                opacity="0.72"
              />
              <path
                d="M164 72 C118 26, 60 28, 54 66"
                stroke="rgba(255,238,244,0.68)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            </g>

            {/* Right Half of Bow & Tail */}
            <g
              className="transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: ribbonPulled
                  ? 'translate(150px, 16px) rotate(14deg) scale(0.92)'
                  : `translate(${(pullX * 0.7).toFixed(1)}px, 0px) rotate(${(
                      pullProgress * 6
                    ).toFixed(1)}deg)`,
                opacity: ribbonPulled ? 0 : 1,
                transformOrigin: '190px 80px',
              }}
            >
              <path
                d="M206 90 C228 128, 266 195, 294 242 L254 226 L238 252 C216 204, 200 142, 194 98 Z"
                fill="url(#satinTail)"
                stroke="#5A2038"
                strokeWidth="0.9"
              />
              <path
                d="M204 100 C222 140, 246 196, 256 224"
                stroke="rgba(255,232,240,0.55)"
                strokeWidth="3"
                fill="none"
              />
              <path
                d="M204 68 C254 18, 328 10, 338 68 C344 112, 288 138, 206 90 Z"
                fill="url(#satinLoopR)"
                stroke="#63263F"
                strokeWidth="1"
              />
              <path
                d="M212 76 C258 44, 306 46, 312 76 C314 96, 272 106, 212 84 Z"
                fill="url(#satinFoldInner)"
                opacity="0.72"
              />
              <path
                d="M216 72 C262 26, 320 28, 326 66"
                stroke="rgba(255,238,244,0.68)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            </g>

            {/* Hanging Pearl & Kundan Kalira Tassel */}
            <g
              className="dori-kalira-sway transition-all duration-700"
              style={{
                transform: ribbonPulled
                  ? 'translateY(42px)'
                  : `translateY(${(pullY * 0.55).toFixed(1)}px)`,
                opacity: ribbonPulled ? 0 : 1,
                transformOrigin: '190px 98px',
              }}
            >
              {[106, 114, 122, 130, 138, 146].map((cy, idx) => (
                <circle
                  key={`kc-${idx}`}
                  cx="190"
                  cy={cy}
                  r="3"
                  fill="#FFF8EA"
                  stroke="#BA8943"
                  strokeWidth="0.6"
                />
              ))}
              <path
                d="M172 184 C172 162, 182 152, 190 152 C198 152, 208 162, 208 184 Z"
                fill="url(#kundanGold)"
                stroke="#7A5212"
                strokeWidth="1"
              />
              <ellipse
                cx="190"
                cy="169"
                rx="4.4"
                ry="5.8"
                fill="#7D1F58"
                stroke="#FFF0C2"
                strokeWidth="1"
              />
              <circle cx="180" cy="175" r="2.1" fill="#FFFDF4" />
              <circle cx="200" cy="175" r="2.1" fill="#FFFDF4" />
              <circle cx="184" cy="162" r="1.7" fill="#FFFDF4" />
              <circle cx="196" cy="162" r="1.7" fill="#FFFDF4" />
              {[175, 182, 190, 198, 205].map((xPos, i) => (
                <g key={`kd-${i}`}>
                  <line
                    x1={xPos}
                    y1="184"
                    x2={xPos}
                    y2={i === 2 ? 218 : i === 1 || i === 3 ? 206 : 199}
                    stroke="#D4A449"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx={xPos}
                    cy={i === 2 ? 225 : i === 1 || i === 3 ? 211 : 203}
                    rx={i === 2 ? 4.3 : 2.7}
                    ry={i === 2 ? 6.8 : 4.1}
                    fill="#FFF9EE"
                    stroke="#B88940"
                    strokeWidth="0.6"
                  />
                </g>
              ))}
            </g>

            {/* Center Knot */}
            <g
              className="transition-all duration-500 ease-out"
              style={{
                transform: ribbonPulled
                  ? 'scale(0.6) translateY(-10px)'
                  : `scale(${(1 - pullProgress * 0.14).toFixed(2)})`,
                opacity: ribbonPulled ? 0 : 1,
                transformOrigin: '190px 78px',
              }}
            >
              <rect
                x="169"
                y="56"
                width="42"
                height="44"
                rx="14"
                fill="url(#satinKnot)"
                stroke="#581E35"
                strokeWidth="1.2"
              />
              <path
                d="M180 60 Q176 78 181 97"
                stroke="rgba(70,18,40,0.45)"
                strokeWidth="1.6"
                fill="none"
              />
              <path
                d="M200 60 Q204 78 199 97"
                stroke="rgba(70,18,40,0.45)"
                strokeWidth="1.6"
                fill="none"
              />
            </g>
          </svg>
        </div>

        {/* Italic "Pull the pearls" Prompt & Animated Chevron Below Ribbon */}
        <button
          type="button"
          onClick={triggerPullAndOpen}
          className={`mt-1 sm:mt-2 flex flex-col items-center gap-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#742848] px-4 py-1.5 transition-all duration-500 ${
            ribbonPulled ? 'opacity-0 translate-y-4' : 'opacity-100'
          }`}
        >
          <span className="font-display italic text-lg sm:text-xl text-[#3D1D2C] tracking-wide">
            Pull the pearls
          </span>
          <ChevronDown className="w-4 h-4 text-[#6B2742] dori-pull-down" />
        </button>
      </div>

      {/* Skip Opening Control */}
      <button
        type="button"
        onClick={() => {
          onStageChange?.('done');
          onSkip();
        }}
        className="absolute top-4 right-4 z-40 px-4 py-1.5 border border-[#7A3552]/35 bg-[#FFF8F2]/85 text-xs font-ui font-medium text-[#5C253C] hover:text-[#2E111D] transition-colors"
      >
        Skip
      </button>
    </div>
  );
};

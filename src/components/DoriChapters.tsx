import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { InvitationDoc, LanguageCode } from '../firebase';
import {
  AtmosphereLayer,
  GaneshaLineCrest,
  PeonySpraySvg,
  SparklePetalsCanvas,
  useScrollProgress,
} from './DoriAtmosphere';
import { CountdownTimer } from './CountdownTimer';
import { PRIMARY_VENUE } from '../data/weddingData';

interface StitchedFamilyFolioProps {
  activeInvite: InvitationDoc | null;
  brideLine: string;
  groomLine: string;
  requestPleasure: string;
  closingLine: string;
  welcomeBanner: string;
  externalOpenSignal?: number;
  onProgressChange?: (progress: number) => void;
}

/**
 * Chapter 1 — Stitched Silk Family Wedding Envelope inspired by Dori's `#family` chapter.
 * Smoothly orchestrates ribbon parting, wax-seal lift, top triangular flap opening,
 * 3D cover turn, sparkle burst, and wedding letter emergence on both scroll and tap.
 */
export const StitchedFamilyFolio: React.FC<StitchedFamilyFolioProps> = ({
  activeInvite,
  brideLine,
  groomLine,
  requestPleasure,
  closingLine,
  welcomeBanner,
  externalOpenSignal = 0,
  onProgressChange,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollP = useScrollProgress(containerRef, {
    startOffset: 0.94,
    endOffset: 0.42,
  });

  const [overrideTarget, setOverrideTarget] = useState<'auto' | 'open' | 'closed'>('auto');
  const [burstTrigger, setBurstTrigger] = useState(0);
  const burstFiredRef = useRef(false);

  const [animatedP, setAnimatedP] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 1;
    }
    return 0;
  });

  const currentPRef = useRef(animatedP);
  currentPRef.current = animatedP;

  useEffect(() => {
    onProgressChange?.(animatedP);
  }, [animatedP, onProgressChange]);

  const targetP =
    overrideTarget === 'open' ? 1 : overrideTarget === 'closed' ? 0 : scrollP;

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setAnimatedP(targetP);
      return;
    }

    let rafId = 0;

    const tick = () => {
      const current = currentPRef.current;
      const diff = targetP - current;

      if (Math.abs(diff) < 0.0025) {
        currentPRef.current = targetP;
        setAnimatedP(targetP);
        if (targetP > 0.25 && !burstFiredRef.current) {
          burstFiredRef.current = true;
          setBurstTrigger((c) => c + 1);
        }
        return;
      }

      // Smooth exponential glide toward target so both scroll & click unseal smoothly
      const step = diff * 0.075;
      const next = Math.min(1, Math.max(0, current + step));
      currentPRef.current = next;
      setAnimatedP(next);

      if (next > 0.22 && !burstFiredRef.current) {
        burstFiredRef.current = true;
        setBurstTrigger((c) => c + 1);
      } else if (next < 0.08) {
        burstFiredRef.current = false;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [targetP]);

  const smoothstep = (a: number, b: number) => {
    const v = Math.min(1, Math.max(0, (animatedP - a) / (b - a)));
    return v * v * (3 - 2 * v);
  };

  const unwind = smoothstep(0.0, 0.32);
  const flap = smoothstep(0.12, 0.56);
  const turn = smoothstep(0.24, 0.78);
  const letter = smoothstep(0.38, 0.94);

  const isFullyOpen = turn >= 0.985;
  const coverOpacity = Math.max(0, 1 - Math.max(0, turn - 0.45) * 1.85);
  const sashOpacity = Math.max(0, 1 - unwind * 1.15);

  const replayTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (replayTimerRef.current) window.clearTimeout(replayTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (externalOpenSignal <= 0) return;
    if (replayTimerRef.current) window.clearTimeout(replayTimerRef.current);
    burstFiredRef.current = false;
    if (currentPRef.current > 0.6) {
      setOverrideTarget('closed');
      replayTimerRef.current = window.setTimeout(() => {
        setOverrideTarget('open');
      }, 650);
    } else {
      setOverrideTarget('open');
    }
  }, [externalOpenSignal]);

  const handleOpenEnvelope = () => {
    if (replayTimerRef.current) window.clearTimeout(replayTimerRef.current);
    burstFiredRef.current = false;
    setOverrideTarget('open');
  };

  const handleReplayEnvelope = () => {
    if (replayTimerRef.current) window.clearTimeout(replayTimerRef.current);
    burstFiredRef.current = false;
    setOverrideTarget('closed');
    replayTimerRef.current = window.setTimeout(() => {
      setOverrideTarget('open');
    }, 900);
  };

  return (
    <div
      ref={containerRef}
      className="relative py-8 sm:py-16 px-3 sm:px-6 overflow-x-clip"
    >
      <AtmosphereLayer density="soft" />
      <SparklePetalsCanvas
        burstTrigger={burstTrigger}
        className="absolute inset-0 w-full h-full z-20 pointer-events-none"
      />

      <div className="relative z-10 max-w-3xl mx-auto dori-folio-perspective">
        <div
          className="dori-folio-stationery px-5 sm:px-14 py-10 sm:py-16 text-center"
          style={
            {
              '--unwind': unwind.toFixed(4),
              '--flap': flap.toFixed(4),
              '--turn': turn.toFixed(4),
              '--letter': letter.toFixed(4),
            } as React.CSSProperties
          }
        >
          {/* Corner Peony Sprays Inside Stationery */}
          <div className="hidden sm:block absolute -top-2 -left-4 w-28 opacity-75 pointer-events-none">
            <PeonySpraySvg className="w-full h-auto" />
          </div>
          <div className="hidden sm:block absolute -top-2 -right-4 w-28 opacity-75 pointer-events-none scale-x-[-1]">
            <PeonySpraySvg className="w-full h-auto" />
          </div>

          {/* Stationery Inner Letter Content — glides up cleanly out of the silk envelope */}
          <div className="dori-folio-letter relative z-10 space-y-6 sm:space-y-7 text-[#1E1016]">
            <div className="space-y-1.5">
              <GaneshaLineCrest className="w-9 h-9 mx-auto text-[#7A4B12]" />
              <div className="flex items-center justify-center gap-3 text-xs sm:text-sm font-ui font-semibold tracking-wider text-[#7A4B12]">
                <span className="h-px w-8 bg-[#A37A42]/65" />
                <span>शुभ विवाह</span>
                <span className="h-px w-8 bg-[#A37A42]/65" />
              </div>
            </div>

            {activeInvite ? (
              <div className="space-y-1.5 max-w-xl mx-auto">
                <p className="font-display italic text-2xl sm:text-3xl font-semibold text-[#7A1828]">
                  Dear {activeInvite.familyName},
                </p>
                <p className="text-sm sm:text-base font-medium leading-relaxed text-[#3F2B34]">
                  {activeInvite.familyMessage ||
                    activeInvite.welcomeMessage ||
                    requestPleasure}
                </p>
              </div>
            ) : (
              <p className="text-base sm:text-lg italic font-display font-medium max-w-xl mx-auto leading-relaxed text-[#221218]">
                {welcomeBanner || requestPleasure}
              </p>
            )}

            {/* Two Families — Bride First, Then Groom */}
            <div className="grid grid-cols-1 sm:grid-cols-11 gap-5 sm:gap-4 items-center py-6 sm:py-7 border-y border-[#B89361]/40">
              <div className="sm:col-span-5 space-y-1.5">
                <div className="text-xs font-ui font-semibold uppercase tracking-widest text-[#7A4B12]">
                  Bride
                </div>
                <h3 className="font-display text-4xl sm:text-5xl font-medium text-[#2A101B]">
                  Anita
                </h3>
                <p className="text-sm font-medium leading-relaxed text-[#3F2B34]">
                  {brideLine}
                </p>
              </div>

              <div className="sm:col-span-1 font-display italic font-semibold text-3xl text-[#9E7238]">
                &amp;
              </div>

              <div className="sm:col-span-5 space-y-1.5">
                <div className="text-xs font-ui font-semibold uppercase tracking-widest text-[#7A4B12]">
                  Groom
                </div>
                <h3 className="font-script text-5xl sm:text-6xl font-normal text-[#741B40]">
                  Atul
                </h3>
                <p className="text-sm font-medium leading-relaxed text-[#3F2B34]">
                  {groomLine}
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <p className="font-script text-3xl sm:text-4xl text-[#741B40]">
                {closingLine}
              </p>

              <button
                type="button"
                onClick={handleReplayEnvelope}
                className="inline-flex items-center gap-1.5 text-xs font-ui font-semibold uppercase tracking-widest text-[#7A4B12] hover:text-[#5B1325] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay Envelope</span>
              </button>
            </div>
          </div>

          {/* 3D Swinging Silk Envelope Cover & Hinged Triangular Flap */}
          <button
            type="button"
            onClick={handleOpenEnvelope}
            disabled={isFullyOpen}
            aria-label="Open family wedding invitation envelope"
            style={{
              opacity: coverOpacity,
              visibility: isFullyOpen ? 'hidden' : 'visible',
            }}
            className={`dori-folio-cover z-20 flex flex-col items-center justify-between text-[#FDF6EC] p-6 sm:p-10 text-center ${
              isFullyOpen ? 'pointer-events-none' : 'cursor-pointer'
            }`}
          >
            {/* Hinged Top Triangular Envelope Flap */}
            <div
              className="dori-envelope-flap pointer-events-none border-b border-[#F6D58E]/35"
              style={{ opacity: Math.max(0.15, 1 - flap * 0.7) }}
              aria-hidden="true"
            />

            {/* Gold Corner Brackets */}
            <div className="relative z-10 w-full flex items-center justify-between pointer-events-none opacity-75">
              <span className="w-5 h-5 border-t border-l border-[#F6D58E]" />
              <span className="w-5 h-5 border-t border-r border-[#F6D58E]" />
            </div>

            <div className="relative z-10 space-y-2.5 pointer-events-none my-auto">
              <GaneshaLineCrest className="w-9 h-9 mx-auto text-[#F6D58E]" />
              <div className="text-[11px] sm:text-xs font-ui tracking-[0.22em] uppercase text-[#F6D58E]">
                {activeInvite
                  ? `Family Invitation · ${activeInvite.familyName}`
                  : 'Shubh Vivah · Family Invitation'}
              </div>
              <div className="font-display text-3xl sm:text-5xl tracking-wide text-[#FFF7EA]">
                Anita &amp; Atul
              </div>
              <div className="text-xs font-ui text-[#F6D58E]/90 pt-1">
                Sunday, 31 January 2027 · New Delhi
              </div>
              <div className="pt-4 text-[11px] font-ui uppercase tracking-[0.22em] text-[#FCE6BA]/90">
                Tap or scroll to open envelope
              </div>
            </div>

            <div className="relative z-10 w-full flex items-center justify-between pointer-events-none opacity-75">
              <span className="w-5 h-5 border-b border-l border-[#F6D58E]" />
              <span className="w-5 h-5 border-b border-r border-[#F6D58E]" />
            </div>
          </button>

          {/* Two-Piece Parting Crimson Ribbon Sash & Lifting Gold Wax Seal */}
          <div
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none z-30"
            style={{
              opacity: sashOpacity,
              visibility: sashOpacity <= 0.02 ? 'hidden' : 'visible',
            }}
            aria-hidden="true"
          >
            <div className="w-full flex items-center overflow-hidden">
              <div
                className="dori-folio-sash-left w-1/2 h-6 sm:h-7"
                style={{
                  background:
                    'linear-gradient(180deg, #74163c, #e8a3b8 22%, #b04c77 75%, #7b2a50)',
                  boxShadow: '0 4px 10px rgba(76, 23, 48, 0.28)',
                }}
              />
              <div
                className="dori-folio-sash-right w-1/2 h-6 sm:h-7"
                style={{
                  background:
                    'linear-gradient(180deg, #74163c, #e8a3b8 22%, #b04c77 75%, #7b2a50)',
                  boxShadow: '0 4px 10px rgba(76, 23, 48, 0.28)',
                }}
              />
            </div>
            <div
              className="dori-folio-seal absolute w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-[#BD8839] flex items-center justify-center font-display text-xs sm:text-sm font-semibold text-[#5E1A2E]"
              style={{
                background:
                  'radial-gradient(circle at 32% 29%, #fffbec, #efce9c 74%)',
                outline: '2px dotted #fff4d2',
                outlineOffset: '-4px',
                boxShadow: '0 8px 18px rgba(48, 12, 24, 0.32)',
              }}
            >
              A&amp;A
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface PearlDateFolioProps {
  lang: LanguageCode;
  countdownTitle: string;
  labels: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
  hairlineClass: string;
  accentTextClass: string;
  mutedTextClass: string;
}

/**
 * Chapter 2 — Pearl-Handled Wedding Date Folio inspired by Dori's `#date` chapter.
 * Suspended from a dotted beaded pearl handle with a spinning ruby wax seal,
 * highlighting Sunday, 31 January 2027 with a brush-drawn heart ring & live countdown.
 */
export const PearlDateFolio: React.FC<PearlDateFolioProps> = ({
  lang,
  countdownTitle,
  labels,
  hairlineClass,
  accentTextClass,
  mutedTextClass,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const p = useScrollProgress(ref, { startOffset: 0.92, endOffset: 0.35 });

  // January 2027 starts on Friday (index 5 in Sun..Sat grid)
  const leadingBlanks = 5;
  const daysInJan = 31;
  const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <div ref={ref} className="relative py-8 sm:py-14 px-2 sm:px-6 overflow-x-clip">
      <AtmosphereLayer density="soft" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12 text-center">
        <div className="space-y-2">
          <div className={`text-xs font-ui tracking-widest uppercase ${accentTextClass}`}>
            Save The Auspicious Date
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-medium">
            {countdownTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Pearl-Handled Arched Calendar Keepsake */}
          <div className="lg:col-span-5 pt-10 flex justify-center">
            <div className="relative w-full max-w-[300px]">
              {/* Dotted Pearl-Beaded Handle */}
              <div
                aria-hidden="true"
                className="absolute left-1/4 -top-11 w-1/2 h-20 rounded-t-full border-[5px] border-dotted border-[#C2945B] border-b-0 -z-0 origin-[50%_85%]"
                style={{
                  transform: `rotate(${((1 - p) * -8).toFixed(2)}deg)`,
                }}
              />

              {/* Spinning Ruby Wax Seal */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 -top-1 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full z-20 flex items-center justify-center border border-[#CD9D64] text-[#F9E7BE] font-display text-lg font-semibold shadow-md"
                style={{
                  background:
                    'radial-gradient(at 30% 20%, #b36b86, #752a50 60%, #57223f)',
                  outline: '1px solid rgba(246, 207, 136, 0.72)',
                  outlineOffset: '-5px',
                  transform: `rotateY(${((p - 1) * 180).toFixed(1)}deg)`,
                }}
              >
                31
              </div>

              {/* Arched Parchment Calendar */}
              <div className="relative z-10 dori-pearl-folio px-6 pt-14 pb-7">
                <div className="font-display text-2xl font-semibold text-[#7A1828]">
                  {lang === 'hi'
                    ? 'जनवरी 2027'
                    : lang === 'gu'
                    ? 'જાન્યુઆરી 2027'
                    : 'January 2027'}
                </div>
                <div className="text-[11px] font-ui font-semibold uppercase tracking-widest text-[#7A4B12] mb-4">
                  Sunday · 8:00 PM Onwards
                </div>

                <div className="grid grid-cols-7 gap-y-2 text-xs font-ui">
                  {weekdays.map((w, idx) => (
                    <div key={idx} className="text-[#7A4B12] font-bold">
                      {w}
                    </div>
                  ))}
                  {Array.from({ length: leadingBlanks }).map((_, idx) => (
                    <div key={`b-${idx}`} />
                  ))}
                  {Array.from({ length: daysInJan }).map((_, idx) => {
                    const day = idx + 1;
                    const isWeddingDay = day === 31;
                    return (
                      <div
                        key={day}
                        className={`relative py-1 tabular-nums flex items-center justify-center ${
                          isWeddingDay
                            ? 'font-bold text-[#7A1828]'
                            : 'font-medium text-[#3A272E]'
                        }`}
                      >
                        <span>{day}</span>
                        {isWeddingDay && (
                          <svg
                            viewBox="0 0 36 34"
                            className="dori-heart-pulse absolute -inset-1.5 w-9 h-9 mx-auto pointer-events-none"
                            aria-hidden="true"
                          >
                            <path
                              d="M18 29 C11 23, 4 17, 4 10.5 C4 6.5, 7.2 4, 11 4 C13.8 4, 16.4 5.5, 18 8 C19.6 5.5, 22.2 4, 25 4 C28.8 4, 32 6.5, 32 10.5 C32 17, 25 23, 18 29 Z"
                              fill="none"
                              stroke="#9E2542"
                              strokeWidth="2.1"
                              strokeLinecap="round"
                              strokeDasharray="100"
                              strokeDashoffset={Math.round((1 - p) * 100)}
                            />
                          </svg>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Live Countdown & Venue Line */}
          <div className="lg:col-span-7 space-y-6">
            <CountdownTimer
              labels={labels}
              hairlineClass={hairlineClass}
              accentTextClass={accentTextClass}
              mutedTextClass={mutedTextClass}
            />
            <div className={`text-sm ${mutedTextClass} space-y-1 pt-2`}>
              <div className="font-display text-xl text-[#8F241E] font-semibold">
                {PRIMARY_VENUE.name}
              </div>
              <p className="max-w-md mx-auto leading-relaxed">
                {PRIMARY_VENUE.address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

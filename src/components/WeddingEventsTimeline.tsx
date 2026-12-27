import React, { useRef } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { PRIMARY_VENUE, WeddingEvent } from '../data/weddingData';
import { LanguageCode } from '../firebase';
import { AtmosphereLayer, useScrollProgress } from './DoriAtmosphere';

interface WeddingEventsTimelineProps {
  events: WeddingEvent[];
  lang: LanguageCode;
  title: string;
  subtitle: string;
  dressCodeLabel: string;
  getDirectionsLabel: string;
  textPrimaryClass: string;
  textMutedClass: string;
  accentTextClass: string;
  hairlineClass: string;
  showToggleAll?: boolean;
  showingAll?: boolean;
  onToggleAll?: () => void;
}

const CeremonyIllustration: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'mayan-poojan':
      return (
        <svg viewBox="0 0 88 88" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" aria-hidden="true">
          <ellipse cx="44" cy="70" rx="28" ry="6" fill="#E8C77B" stroke="#9A7223" strokeWidth="1.5" />
          <path d="M32 62 C30 50, 34 40, 44 40 C54 40, 58 50, 56 62 Z" fill="#C97A2B" stroke="#78350F" strokeWidth="1.4" />
          <path d="M36 40 L40 31 L48 31 L52 40 Z" fill="#D99B38" stroke="#78350F" strokeWidth="1.2" />
          <ellipse cx="44" cy="27" rx="7" ry="6" fill="#7A4924" />
          <path d="M30 38 C24 31, 28 24, 36 30" fill="#4D7C43" stroke="#2D5226" strokeWidth="1" />
          <path d="M58 38 C64 31, 60 24, 52 30" fill="#4D7C43" stroke="#2D5226" strokeWidth="1" />
          <path d="M44 13 C47 18, 47 22, 44 24 C41 22, 41 18, 44 13 Z" fill="#F59E0B" />
          <circle cx="24" cy="64" r="3" fill="#D97706" />
          <circle cx="64" cy="64" r="3" fill="#D97706" />
        </svg>
      );
    case 'haldi':
      return (
        <svg viewBox="0 0 88 88" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" aria-hidden="true">
          <circle cx="44" cy="42" r="24" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="5" strokeDasharray="4 2" />
          <circle cx="44" cy="42" r="19" fill="none" stroke="#D97706" strokeWidth="1.2" />
          <line x1="34" y1="24" x2="34" y2="59" stroke="#F59E0B" strokeWidth="1.2" opacity="0.6" />
          <line x1="44" y1="22" x2="44" y2="62" stroke="#F59E0B" strokeWidth="1.2" opacity="0.6" />
          <line x1="54" y1="24" x2="54" y2="59" stroke="#F59E0B" strokeWidth="1.2" opacity="0.6" />
          <rect x="14" y="54" width="10" height="18" rx="2" fill="#F59E0B" opacity="0.85" />
          <rect x="64" y="54" width="10" height="18" rx="2" fill="#F59E0B" opacity="0.85" />
          <ellipse cx="44" cy="70" rx="16" ry="5" fill="#FBBF24" stroke="#B45309" strokeWidth="1.3" />
          <circle cx="23" cy="24" r="4" fill="#DC2626" />
          <circle cx="65" cy="24" r="4" fill="#DC2626" />
        </svg>
      );
    case 'mehendi':
      return (
        <svg viewBox="0 0 88 88" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" aria-hidden="true">
          {/* Two henna-adorned palms */}
          <path
            d="M20 68 L20 42 C20 38, 24 38, 24 42 L24 52 L25 32 C25 28, 29 28, 29 32 L29 48 L31 28 C31 24, 35 24, 35 28 L35 48 L37 33 C37 29, 41 29, 41 33 L41 68 Z"
            fill="#F3D9C6"
            stroke="#8B4513"
            strokeWidth="1.2"
          />
          <path
            d="M47 68 L47 33 C47 29, 51 29, 51 33 L51 48 L53 28 C53 24, 57 24, 57 28 L57 48 L59 32 C59 28, 63 28, 63 32 L63 52 L64 42 C64 38, 68 38, 68 42 L68 68 Z"
            fill="#F3D9C6"
            stroke="#8B4513"
            strokeWidth="1.2"
          />
          <circle cx="30" cy="56" r="5" fill="none" stroke="#7A271A" strokeWidth="1.3" />
          <circle cx="30" cy="56" r="2" fill="#7A271A" />
          <circle cx="58" cy="56" r="5" fill="none" stroke="#7A271A" strokeWidth="1.3" />
          <circle cx="58" cy="56" r="2" fill="#7A271A" />
        </svg>
      );
    case 'sangeet':
      return (
        <svg viewBox="0 0 88 88" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" aria-hidden="true">
          <circle cx="22" cy="24" r="9" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="1.2" />
          <line x1="22" y1="6" x2="22" y2="15" stroke="#9CA3AF" strokeWidth="1.2" />
          <path d="M12 40 C14 36, 18 38, 16 44" stroke="#6B7280" strokeWidth="1.3" fill="none" />
          {/* Dancing couple */}
          <circle cx="44" cy="24" r="5" fill="#78350F" />
          <path d="M40 31 L48 31 L50 52 L38 52 Z" fill="#1F2937" />
          <path d="M40 52 L36 72 M48 52 L52 72" stroke="#1F2937" strokeWidth="2.5" />
          <circle cx="62" cy="27" r="4.5" fill="#78350F" />
          <path d="M58 33 L66 33 L74 69 L51 69 Z" fill="#8B231E" />
          <path d="M48 35 L58 35" stroke="#78350F" strokeWidth="2" />
        </svg>
      );
    case 'baraat-wedding':
      return (
        <svg viewBox="0 0 88 88" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" aria-hidden="true">
          {/* Sacred red & gold Gathbandhan knot */}
          <path d="M10 34 Q32 24 44 44 Q28 50 10 46 Z" fill="#B91C1C" opacity="0.9" />
          <path d="M78 34 Q56 24 44 44 Q60 50 78 46 Z" fill="#F3E5C0" stroke="#C5A059" strokeWidth="1.2" />
          <path d="M44 44 L34 72 L42 74 L44 48 Z" fill="#B91C1C" />
          <path d="M44 44 L54 72 L46 74 L44 48 Z" fill="#E8D2A6" stroke="#C5A059" strokeWidth="1" />
          <circle cx="44" cy="44" r="6" fill="#D97706" stroke="#78350F" strokeWidth="1.3" />
        </svg>
      );
    case 'reception-dinner':
      return (
        <svg viewBox="0 0 88 88" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" aria-hidden="true">
          {/* Regal bride & groom */}
          <circle cx="36" cy="23" r="4.5" fill="#78350F" />
          <path d="M31 29 L41 29 L47 68 L22 68 Z" fill="#8B231E" />
          <path d="M31 29 L44 50" stroke="#FBBF24" strokeWidth="1.5" />
          <circle cx="53" cy="21" r="4.5" fill="#78350F" />
          <path d="M48 16 Q53 12 58 16 Z" fill="#DC2626" />
          <path d="M48 27 L58 27 L60 52 L46 52 Z" fill="#F5EFE2" stroke="#C5A059" strokeWidth="1.2" />
          <path d="M49 52 L49 70 M57 52 L57 70" stroke="#D6C7A9" strokeWidth="2.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 88 88" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" aria-hidden="true">
          {/* Vidai lotus & blessings */}
          <path d="M44 18 C52 30, 52 44, 44 56 C36 44, 36 30, 44 18 Z" fill="#F3D9C6" stroke="#8B231E" strokeWidth="1.3" />
          <path d="M44 56 C32 48, 22 38, 24 26 C34 32, 40 42, 44 56 Z" fill="#F8E7D8" stroke="#9A7223" strokeWidth="1.2" />
          <path d="M44 56 C56 48, 66 38, 64 26 C54 32, 48 42, 44 56 Z" fill="#F8E7D8" stroke="#9A7223" strokeWidth="1.2" />
          <path d="M22 66 Q44 58 66 66" stroke="#9A7223" strokeWidth="1.5" fill="none" />
        </svg>
      );
  }
};

const FloralCornerVine: React.FC = () => (
  <svg
    viewBox="0 0 260 220"
    className="w-40 sm:w-56 h-auto pointer-events-none select-none opacity-90"
    aria-hidden="true"
  >
    <path
      d="M14 210 C16 130, 26 70, 62 36 C100 16, 168 18, 240 16"
      stroke="#C5A059"
      strokeWidth="2.2"
      fill="none"
    />
    {/* Stylized watercolor rose blooms */}
    <g transform="translate(52, 46)">
      <circle cx="0" cy="0" r="24" fill="#D97A73" opacity="0.85" />
      <circle cx="-6" cy="-4" r="15" fill="#E8998D" />
      <circle cx="4" cy="3" r="11" fill="#F5C6AA" />
      <circle cx="0" cy="0" r="5" fill="#C97A2B" />
    </g>
    <g transform="translate(106, 28)">
      <circle cx="0" cy="0" r="14" fill="#F2B5A8" opacity="0.9" />
      <circle cx="0" cy="0" r="6" fill="#F6D58E" />
    </g>
    <g transform="translate(154, 24)">
      <circle cx="0" cy="0" r="11" fill="#E48F84" opacity="0.88" />
      <circle cx="0" cy="0" r="4" fill="#F6D58E" />
    </g>
    <g transform="translate(34, 98)">
      <circle cx="0" cy="0" r="15" fill="#F2B5A8" opacity="0.85" />
      <circle cx="0" cy="0" r="5" fill="#F6D58E" />
    </g>
    {/* Delicate sage botanical leaves */}
    <ellipse cx="82" cy="56" rx="12" ry="5" transform="rotate(28 82 56)" fill="#7A9B76" opacity="0.8" />
    <ellipse cx="132" cy="40" rx="11" ry="4.5" transform="rotate(-18 132 40)" fill="#7A9B76" opacity="0.8" />
    <ellipse cx="188" cy="24" rx="13" ry="5" transform="rotate(14 188 24)" fill="#7A9B76" opacity="0.75" />
    <ellipse cx="26" cy="138" rx="11" ry="5" transform="rotate(-62 26 138)" fill="#7A9B76" opacity="0.75" />
  </svg>
);

export const WeddingEventsTimeline: React.FC<WeddingEventsTimelineProps> = ({
  events,
  lang,
  title,
  subtitle,
  dressCodeLabel,
  getDirectionsLabel,
  textPrimaryClass,
  textMutedClass,
  accentTextClass,
  hairlineClass,
  showToggleAll,
  showingAll,
  onToggleAll,
}) => {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const progress = useScrollProgress(timelineRef, {
    startOffset: 0.92,
    endOffset: 0.25,
  });

  const dayOneEvents = events.filter((e) =>
    ['mayan-poojan', 'haldi', 'mehendi', 'sangeet'].includes(e.id)
  );
  const dayTwoEvents = events.filter((e) =>
    ['baraat-wedding', 'reception-dinner', 'vidai'].includes(e.id)
  );

  const hospitalitySchedule = [
    {
      time: { en: '10:30 AM', hi: 'प्रातः 10:30', gu: 'સવારે 10:30' },
      label: { en: 'Breakfast', hi: 'प्रातःकालीन जलपान', gu: 'સવારનો નાસ્તો' },
    },
    {
      time: { en: '2:00 PM', hi: 'दोपहर 2:00', gu: 'બપોરે 2:00' },
      label: { en: 'Lunch', hi: 'मध्याह्न भोज', gu: 'બપોરનું ભોજન' },
    },
    {
      time: { en: '4:00 PM', hi: 'सायं 4:00', gu: 'સાંજે 4:00' },
      label: { en: 'Tea & Snacks', hi: 'चाय एवं अल्पाहार', gu: 'ચા અને નાસ્તો' },
    },
    {
      time: { en: '8:00 PM onwards', hi: 'रात्रि 8:00 से', gu: 'રાત્રે 8:00 કલાકથી' },
      label: {
        en: 'Wedding Dinner · RP Garden',
        hi: 'प्रीतिभोज · आर.पी. गार्डन',
        gu: 'શુભ ભોજન · આર.પી. ગાર્ડન',
      },
    },
  ];

  const renderEventRow = (ev: WeddingEvent, index: number, alignRight?: boolean) => {
    const threshold = Math.min(0.6, index * 0.14);
    const localP = Math.min(1, Math.max(0, (progress - threshold) / 0.35));
    const smooth = localP * localP * (3 - 2 * localP);

    return (
      <div
        key={ev.id}
        style={{
          opacity: Math.max(0.75, smooth),
          transform: `translateY(${((1 - smooth) * 14).toFixed(1)}px)`,
        }}
        className={`flex items-center gap-4 sm:gap-5 py-4 group transition-[opacity,transform] duration-300 ${
          alignRight ? 'sm:flex-row-reverse sm:text-right' : ''
        }`}
      >
        <div className="transition-transform duration-500 group-hover:scale-105">
          <CeremonyIllustration id={ev.id} />
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <div className={`text-xs sm:text-sm font-ui font-bold tracking-wide ${accentTextClass}`}>
            {ev.timeLabel[lang]}
          </div>
          <h4 className={`font-display text-2xl sm:text-[26px] font-semibold leading-tight ${textPrimaryClass}`}>
            {ev.title[lang]}
          </h4>
          <div className={`text-xs sm:text-[13px] font-ui font-medium ${textMutedClass}`}>
            {ev.venueName} · {dressCodeLabel}: {ev.dressCode[lang]}
          </div>
          <div className={`pt-0.5 flex items-center gap-3 text-xs font-ui font-semibold ${alignRight ? 'sm:justify-end' : ''}`}>
            <a
              href={ev.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 ${accentTextClass} hover:underline`}
            >
              <MapPin className="w-3 h-3" />
              {getDirectionsLabel}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      ref={timelineRef}
      className={`relative border-y ${hairlineClass} overflow-hidden`}
    >
      <AtmosphereLayer showButterflies density="festive" />

      {/* Top-Left Botanical Rose Vine */}
      <div className="hidden sm:block absolute -top-2 -left-2 pointer-events-none z-0">
        <FloralCornerVine />
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Main Illustrated Two-Day Timeline Area */}
        <div className="lg:col-span-9 py-10 sm:py-12 px-2 sm:px-8 space-y-10">
          <div className="text-center space-y-2 max-w-xl mx-auto sm:pt-4">
            <div className={`text-xs font-ui font-semibold tracking-widest uppercase ${accentTextClass}`}>
              Anita + Atul
            </div>
            <h2 className={`font-display text-3xl sm:text-5xl font-semibold ${textPrimaryClass}`}>
              {title}
            </h2>
            <p className={`text-sm font-medium ${textMutedClass}`}>{subtitle}</p>
            {showToggleAll && onToggleAll && (
              <button
                type="button"
                onClick={onToggleAll}
                className={`mt-2 inline-block px-4 py-1.5 border-b ${hairlineClass} text-xs font-ui font-semibold ${accentTextClass}`}
              >
                {showingAll
                  ? 'Show My Personalized Schedule'
                  : 'View All 7 Ceremonies'}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-11 gap-8 md:gap-4 items-start">
            {/* Day 1 Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="text-center md:text-right pb-2 border-b border-[#7A1D2B]/30">
                <span className={`font-ui text-xs sm:text-sm font-bold tracking-wider uppercase ${accentTextClass}`}>
                  {lang === 'hi'
                    ? 'शनिवार, 30 जनवरी 2027'
                    : lang === 'gu'
                    ? 'શનિવાર, 30 જાન્યુઆરી 2027'
                    : 'Saturday, 30 January 2027'}
                </span>
              </div>
              <div className="divide-y divide-[#C5A059]/20">
                {dayOneEvents.length > 0 ? (
                  dayOneEvents.map((ev, idx) => renderEventRow(ev, idx, true))
                ) : (
                  <p className={`text-xs text-center py-6 ${textMutedClass}`}>
                    No ceremonies scheduled on Day 1 for this pass.
                  </p>
                )}
              </div>
            </div>

            {/* Center Vertical Node Spine */}
            <div
              className="hidden md:flex md:col-span-1 flex-col items-center justify-between py-12 self-stretch"
              aria-hidden="true"
            >
              <div className="w-3.5 h-3.5 rounded-full bg-[#3A2818]" />
              <div className="w-0.5 flex-1 bg-[#3A2818]" />
              <div className="w-3.5 h-3.5 rounded-full bg-[#3A2818]" />
              <div className="w-0.5 flex-1 bg-[#3A2818]" />
              <div className="w-3.5 h-3.5 rounded-full bg-[#3A2818]" />
              <div className="w-0.5 flex-1 bg-[#3A2818]" />
              <div className="w-3.5 h-3.5 rounded-full bg-[#3A2818]" />
            </div>

            {/* Day 2 & Vidai Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="text-center md:text-left pb-2 border-b border-[#7A1D2B]/30">
                <span className={`font-ui text-xs sm:text-sm font-bold tracking-wider uppercase ${accentTextClass}`}>
                  {lang === 'hi'
                    ? 'रविवार 31 जन – सोम 1 फर 2027'
                    : lang === 'gu'
                    ? 'રવિવાર 31 જાન્યુ – સોમ 1 ફેબ્રુ 2027'
                    : 'Sun 31 Jan – Mon 1 Feb 2027'}
                </span>
              </div>
              <div className="divide-y divide-[#C5A059]/20">
                {dayTwoEvents.length > 0 ? (
                  dayTwoEvents.map((ev, idx) => renderEventRow(ev, idx + 2, false))
                ) : (
                  <p className={`text-xs text-center py-6 ${textMutedClass}`}>
                    No ceremonies scheduled on Day 2 for this pass.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Crimson Hospitality & Dining Column (Inspired by Reference Panel) */}
        <aside className="lg:col-span-3 bg-[#8F241E] text-[#FDF6EC] p-7 sm:p-8 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            {/* Festive Feast Decorative Header Illustration */}
            <div className="flex items-center justify-center pt-1" aria-hidden="true">
              <svg viewBox="0 0 120 64" className="w-28 h-14">
                <ellipse cx="60" cy="48" rx="40" ry="11" fill="#5D1612" stroke="#E8C77B" strokeWidth="1.4" />
                <ellipse cx="60" cy="43" rx="34" ry="8" fill="#F6D58E" />
                <path d="M36 42 Q60 28 84 42" stroke="#C97A2B" strokeWidth="2" fill="none" />
                <circle cx="46" cy="36" r="4" fill="#DC2626" />
                <circle cx="60" cy="33" r="4.5" fill="#16A34A" />
                <circle cx="74" cy="36" r="4" fill="#F59E0B" />
              </svg>
            </div>

            <div className="space-y-1 border-b border-[#E8C77B]/35 pb-3">
              <div className="text-xs font-ui tracking-widest uppercase text-[#F6D58E]">
                Everyday Hospitality
              </div>
              <h3 className="font-display text-2xl font-semibold text-white">
                Feast &amp; Dining
              </h3>
            </div>

            <div className="space-y-5">
              {hospitalitySchedule.map((item) => (
                <div key={item.label.en} className="space-y-0.5">
                  <div className="font-ui text-xs tracking-wider text-[#F6D58E] font-semibold">
                    {item.time[lang]}
                  </div>
                  <div className="font-display text-xl italic text-white">
                    {item.label[lang]}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5 pt-4 border-t border-[#E8C77B]/30">
            <div className="text-xs font-ui text-[#FBE9D0]/90 leading-relaxed">
              {PRIMARY_VENUE.name} · Mohan Garden, Uttam Nagar, New Delhi 110059
            </div>

            {/* Circular Botanical Couple Seal ("A & A") */}
            <div className="flex justify-center pt-1">
              <div className="w-24 h-24 rounded-full border border-[#E8C77B]/75 flex flex-col items-center justify-center relative">
                <div className="font-display text-2xl font-semibold tracking-wider text-white">
                  A <span className="text-[#F6D58E] italic">&amp;</span> A
                </div>
                <div className="text-[10px] font-ui tracking-widest text-[#F6D58E]">
                  31 · 01 · 2027
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  ChevronDown,
  ExternalLink,
  MailOpen,
  MapPin,
  Music,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { User } from 'firebase/auth';
import {
  BackgroundPatternId,
  checkIsAdmin,
  ColorSchemeId,
  fetchInvitationById,
  fetchWeddingSettings,
  FontPresetId,
  InvitationDoc,
  LanguageCode,
  subscribeToAuth,
  WeddingSettingsDoc,
} from './firebase';
import {
  COLOR_SCHEMES,
  GENERATED_ASSETS,
  PRIMARY_VENUE,
  TRANSLATIONS,
  WEDDING_EVENTS,
  YOUTUBE_MUSIC_LINK,
} from './data/weddingData';
import { royalMusic } from './utils/royalMusic';
import { MughalArchDivider } from './components/RoyalMotifs';
import { WeddingEventsTimeline } from './components/WeddingEventsTimeline';
import { VenueMapSection } from './components/VenueMapSection';
import { AdminDashboard } from './components/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { DoriOpeningGate } from './components/DoriOpeningGate';
import {
  EmbroideredBirdGardenFooterSvg,
  GaneshaLineCrest,
  SkyDoveSvg,
  SparklePetalsCanvas,
  WisteriaCornerGarlandSvg,
} from './components/DoriAtmosphere';
import { PearlDateFolio, StitchedFamilyFolio } from './components/DoriChapters';

const DEFAULT_SETTINGS: WeddingSettingsDoc = {
  weddingHashtag: '#AnitaWedsAtul',
  defaultLanguage: 'en',
  colorScheme: 'ivory-gold',
  fontPreset: 'royal-serif',
  backgroundPattern: 'palace-arch',
  welcomeBanner:
    'Request the pleasure of your company at their wedding celebration',
  customAudioUrl: '',
};

const RevealSection: React.FC<{
  id?: string;
  className?: string;
  children: React.ReactNode;
}> = ({ id, className = '', children }) => {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`reveal-section ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </section>
  );
};

function WeddingAppContent() {
  const urlParams = useMemo(
    () => new URLSearchParams(window.location.search),
    []
  );
  const initialInviteSlug = urlParams.get('invite');

  const [viewMode, setViewMode] = useState<'invite' | 'admin'>('invite');
  const [globalSettings, setGlobalSettings] =
    useState<WeddingSettingsDoc>(DEFAULT_SETTINGS);
  const [activeInvite, setActiveInvite] = useState<InvitationDoc | null>(null);
  const [loadingInvite, setLoadingInvite] = useState<boolean>(
    Boolean(initialInviteSlug)
  );
  const [showAllEvents, setShowAllEvents] = useState<boolean>(false);

  // Personalization overrides
  const [lang, setLang] = useState<LanguageCode>('en');
  const [colorScheme, setColorScheme] = useState<ColorSchemeId>('ivory-gold');
  const [fontPreset, setFontPreset] = useState<FontPresetId>('royal-serif');
  const [bgPattern, setBgPattern] =
    useState<BackgroundPatternId>('palace-arch');
  const [showCustomizerBar, setShowCustomizerBar] = useState(false);

  // Music player state, Dori silk gate sync & family envelope sync state
  const [showOpeningGate, setShowOpeningGate] = useState(true);
  const [gateStage, setGateStage] = useState<
    'sealed' | 'pulling' | 'parting' | 'done'
  >('sealed');
  const [gateRunKey, setGateRunKey] = useState(0);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [userPausedMusic, setUserPausedMusic] = useState(false);
  const [envelopeProgress, setEnvelopeProgress] = useState(0);
  const [envelopeOpenSignal, setEnvelopeOpenSignal] = useState(0);
  const envelopeSectionRef = useRef<HTMLElement | null>(null);
  const envelopeScrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (envelopeScrollTimerRef.current) {
        window.clearTimeout(envelopeScrollTimerRef.current);
      }
    };
  }, []);

  const heroEntered =
    !showOpeningGate || gateStage === 'parting' || gateStage === 'done';

  const handleOpenFamilyEnvelopeSynced = () => {
    if (envelopeScrollTimerRef.current) {
      window.clearTimeout(envelopeScrollTimerRef.current);
    }
    envelopeSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
    envelopeScrollTimerRef.current = window.setTimeout(() => {
      setEnvelopeOpenSignal((s) => s + 1);
    }, 340);
  };

  // Firebase Auth for Admin Console
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authReady, setAuthReady] = useState(false);

  // Google Maps Case A Quota Exceeded Banner
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    const unsub = subscribeToAuth(async (nextUser) => {
      setUser(nextUser);
      const adminOk = await checkIsAdmin(nextUser);
      setIsAdmin(adminOk);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const loadInviteBySlug = React.useCallback(async (slug: string | null) => {
    if (!slug) {
      setActiveInvite(null);
      setLoadingInvite(false);
      return;
    }
    setLoadingInvite(true);
    const inv = await fetchInvitationById(slug);
    setActiveInvite(inv);
    if (inv) {
      setLang(inv.language);
      setColorScheme(inv.colorScheme);
      setFontPreset(inv.fontPreset);
      setBgPattern(inv.backgroundPattern);
    }
    setLoadingInvite(false);
  }, []);

  useEffect(() => {
    let active = true;
    const bootstrap = async () => {
      const settings = await fetchWeddingSettings();
      if (!active) return;
      if (settings) {
        setGlobalSettings(settings);
        royalMusic.setCustomUrl(settings.customAudioUrl);
        if (!initialInviteSlug) {
          setLang(settings.defaultLanguage);
          setColorScheme(settings.colorScheme);
          setFontPreset(settings.fontPreset);
          setBgPattern(settings.backgroundPattern);
        }
      }
      if (initialInviteSlug) {
        await loadInviteBySlug(initialInviteSlug);
      }
    };
    void bootstrap();
    return () => {
      active = false;
    };
  }, [initialInviteSlug, loadInviteBySlug]);

  useEffect(() => {
    const unsub = royalMusic.onPlayStateChange((playing) => {
      setMusicPlaying(playing);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (viewMode !== 'invite' || userPausedMusic) return;

    let unlocked = false;
    const tryStartMusic = async () => {
      if (unlocked || userPausedMusic) return;
      const ok = await royalMusic.play();
      if (ok) {
        unlocked = true;
        setMusicPlaying(true);
        window.removeEventListener('pointerdown', onFirstGesture);
        window.removeEventListener('keydown', onFirstGesture);
      }
    };

    const onFirstGesture = () => {
      void tryStartMusic();
    };

    void tryStartMusic();
    window.addEventListener('pointerdown', onFirstGesture, { passive: true });
    window.addEventListener('keydown', onFirstGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };
  }, [viewMode, userPausedMusic]);

  const toggleMusic = async () => {
    if (musicPlaying) {
      royalMusic.pause();
      setMusicPlaying(false);
      setUserPausedMusic(true);
    } else {
      setUserPausedMusic(false);
      const ok = await royalMusic.play();
      setMusicPlaying(ok);
    }
  };

  const theme = COLOR_SCHEMES[colorScheme];
  const copy = TRANSLATIONS[lang];
  const activeHashtag =
    activeInvite?.weddingHashtag || globalSettings.weddingHashtag;

  const displayedEvents = useMemo(() => {
    if (
      activeInvite &&
      activeInvite.invitedEvents.length > 0 &&
      !showAllEvents
    ) {
      const filtered = WEDDING_EVENTS.filter((e) =>
        activeInvite.invitedEvents.includes(e.id)
      );
      if (filtered.length > 0) return filtered;
    }
    return WEDDING_EVENTS;
  }, [activeInvite, showAllEvents]);

  const handlePreviewInviteFromAdmin = async (inviteId: string) => {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set('invite', inviteId);
    window.history.replaceState({}, '', nextUrl.toString());
    await loadInviteBySlug(inviteId);
    setViewMode('invite');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quotaBanner = mapsQuotaExceeded ? (
    <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
      <span>
        Google Maps Platform quota reached. If you are the app owner, visit{' '}
        <a
          href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold text-amber-950 hover:text-amber-800"
        >
          maps developer site
        </a>{' '}
        for instructions to update your account.
      </span>
    </div>
  ) : null;

  if (viewMode === 'admin') {
    return (
      <>
        {quotaBanner}
        <AdminDashboard
          user={user}
          isAdmin={isAdmin}
          authReady={authReady}
          globalSettings={globalSettings}
          onGlobalSettingsSaved={(next) => {
            setGlobalSettings(next);
            royalMusic.setCustomUrl(next.customAudioUrl);
            if (!activeInvite) {
              setLang(next.defaultLanguage);
              setColorScheme(next.colorScheme);
              setFontPreset(next.fontPreset);
              setBgPattern(next.backgroundPattern);
            }
          }}
          onPreviewInvite={(id) => void handlePreviewInviteFromAdmin(id)}
          onExitAdmin={() => setViewMode('invite')}
        />
      </>
    );
  }

  return (
    <div
      className={`min-h-screen overflow-x-clip ${theme.pageBg} ${colorScheme === 'midnight-gold' ? '' : 'dori-page-silk'} ${theme.textPrimary} preset-${fontPreset} pattern-${bgPattern} transition-colors duration-300`}
    >
      {showOpeningGate && (
        <DoriOpeningGate
          key={gateRunKey}
          brideName="Anita"
          groomName="Atul"
          weddingDateText={
            lang === 'hi'
              ? '31 जनवरी 2027'
              : lang === 'gu'
              ? '31 જાન્યુઆરી 2027'
              : '31 January 2027'
          }
          venueShortText={
            lang === 'hi'
              ? 'नई दिल्ली'
              : lang === 'gu'
              ? 'નવી દિલ્હી'
              : 'New Delhi'
          }
          familyWelcome={
            activeInvite
              ? `Personal Invitation for ${activeInvite.familyName}`
              : undefined
          }
          onUnlockMusicAndOpen={() => {
            setUserPausedMusic(false);
            void royalMusic.play().then((ok) => {
              if (ok) setMusicPlaying(true);
            });
          }}
          onStageChange={setGateStage}
          onComplete={() => {
            setGateStage('done');
            setShowOpeningGate(false);
          }}
          onSkip={() => {
            setGateStage('done');
            setShowOpeningGate(false);
          }}
        />
      )}
      {quotaBanner}

      {/* Full-Viewport Golden-Hour Sunrise Sky & Floral Garden Mandap Hero (No Navbar) */}
      <section
        id="top"
        className="relative min-h-[92vh] sm:min-h-[96vh] flex flex-col justify-between overflow-hidden"
      >
        {/* Layered Sunrise Sky + Sunlit Garden Pavilion Scenery Blended Seamlessly Into Full Page */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Warm Horizon Sunburst Glow & Diagonal Light Beams */}
          <div
            className="dori-sun-glow absolute inset-0"
            style={{
              background:
                colorScheme === 'midnight-gold'
                  ? 'radial-gradient(circle at 16% 56%, rgba(212, 175, 90, 0.28), transparent 48%)'
                  : 'radial-gradient(circle at 16% 56%, rgba(255, 224, 150, 0.72), transparent 50%)',
            }}
          />
          <div
            className="dori-sunray absolute inset-0"
            style={{
              background:
                colorScheme === 'midnight-gold'
                  ? 'linear-gradient(118deg, rgba(227,193,110,0.08) 12%, transparent 38%, rgba(227,193,110,0.05) 56%, transparent 76%)'
                  : 'linear-gradient(118deg, rgba(255,239,198,0.48) 12%, transparent 38%, rgba(255,222,175,0.3) 56%, transparent 76%)',
            }}
          />

          {/* Protective Luminance Mist Behind Center Typography So Every Word Pops Cleanly */}
          <div
            className="absolute inset-x-0 top-[10%] h-[58%]"
            style={{
              background:
                colorScheme === 'midnight-gold'
                  ? 'radial-gradient(ellipse at 50% 46%, rgba(20, 16, 28, 0.72) 0%, transparent 72%)'
                  : 'radial-gradient(ellipse at 50% 46%, rgba(255, 249, 250, 0.86) 0%, rgba(250, 238, 243, 0.45) 48%, rgba(250, 238, 243, 0) 74%)',
            }}
          />

          {/* Lower Vista — Sunlit Garden Mandap Fading Seamlessly Into Full-Page Silk Canvas */}
          <div
            className={`dori-hero-mandap ${
              heroEntered ? 'is-entered' : ''
            } absolute inset-x-0 bottom-0 h-[54%] sm:h-[58%]`}
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.38) 30%, rgba(0,0,0,0.78) 62%, rgba(0,0,0,0.45) 84%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.38) 30%, rgba(0,0,0,0.78) 62%, rgba(0,0,0,0.45) 84%, transparent 100%)',
            }}
          >
            <img
              src={GENERATED_ASSETS.heroPalace}
              alt="Sunlit Wedding Garden Mandap Courtyard"
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover object-center ${
                colorScheme === 'midnight-gold' ? 'opacity-35' : 'opacity-65'
              }`}
            />
          </div>

          {/* Soft Pastel Veil Behind Lower Date & CTA Horizon for Effortless Text Contrast */}
          <div
            className="absolute inset-x-0 bottom-0 h-48"
            style={{
              background:
                colorScheme === 'midnight-gold'
                  ? 'linear-gradient(to top, #16141A 12%, rgba(22,20,26,0.65) 55%, transparent 100%)'
                  : 'linear-gradient(to top, rgba(249,238,242,0.92) 8%, rgba(249,238,242,0.62) 52%, transparent 100%)',
            }}
          />

          {/* Cascading Lavender Wisteria & Blush Rose Corner Garlands */}
          <WisteriaCornerGarlandSvg
            className={`dori-blossom absolute -top-2 -left-4 w-36 sm:w-52 lg:w-64 transition-opacity duration-1000 ${
              heroEntered ? 'opacity-95' : 'opacity-0'
            }`}
          />
          <WisteriaCornerGarlandSvg
            flipX
            className={`dori-blossom-east absolute -top-2 -right-4 w-36 sm:w-52 lg:w-64 transition-opacity duration-1000 ${
              heroEntered ? 'opacity-95' : 'opacity-0'
            }`}
          />

          <SparklePetalsCanvas className="absolute inset-0 w-full h-full opacity-80" />
        </div>

        <div className="relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-8 pt-4 sm:pt-7 pb-10 sm:pb-14 flex-1 flex flex-col justify-between gap-6">
          {/* Discreet High-Visibility Micro Utility Controls (No Navbar Box) */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-ui">
            <div
              className={`flex items-center gap-2 min-w-0 px-2.5 py-1 rounded-sm ${
                colorScheme === 'midnight-gold'
                  ? 'bg-[#16141A]/65'
                  : 'bg-[#FFF9FA]/75'
              } backdrop-blur-[2px]`}
            >
              <button
                type="button"
                onClick={() => void toggleMusic()}
                aria-label={
                  musicPlaying ? 'Pause wedding music' : 'Play wedding music'
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 ${theme.accentBg} text-white font-medium whitespace-nowrap shrink-0 cursor-pointer`}
              >
                {musicPlaying ? (
                  <Pause className="w-3 h-3" />
                ) : (
                  <Play className="w-3 h-3" />
                )}
                {musicPlaying ? 'Pause' : 'Play'}
              </button>
              <Music className={`w-3.5 h-3.5 shrink-0 ${theme.accentText}`} />
              <span className={`truncate max-w-[140px] sm:max-w-none ${theme.textPrimary} font-semibold`}>
                Jashn-e-Bahara
              </span>
              <a
                href={YOUTUBE_MUSIC_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={`hidden sm:inline-flex items-center gap-1 ${theme.accentText} font-medium hover:underline whitespace-nowrap shrink-0`}
              >
                YouTube
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div
              className={`flex items-center gap-3 shrink-0 px-2.5 py-1 rounded-sm ${
                colorScheme === 'midnight-gold'
                  ? 'bg-[#16141A]/65'
                  : 'bg-[#FFF9FA]/75'
              } backdrop-blur-[2px]`}
            >
              <div className="flex items-center gap-0.5">
                {(
                  [
                    { code: 'en', label: 'EN' },
                    { code: 'hi', label: 'हिन्दी' },
                    { code: 'gu', label: 'ગુજરાતી' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    className={`px-1.5 py-1 text-xs transition-colors whitespace-nowrap cursor-pointer ${
                      lang === item.code
                        ? `${theme.accentText} font-bold underline underline-offset-4`
                        : `${theme.textPrimary} font-medium opacity-80 hover:opacity-100`
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setGateRunKey((k) => k + 1);
                  setGateStage('sealed');
                  setShowOpeningGate(true);
                }}
                className={`inline-flex items-center gap-1 py-1 ${theme.textPrimary} font-medium opacity-85 hover:opacity-100 whitespace-nowrap cursor-pointer`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Intro</span>
              </button>

              <button
                type="button"
                onClick={() => setShowCustomizerBar((v) => !v)}
                className={`inline-flex items-center gap-1 py-1 ${theme.textPrimary} font-medium opacity-85 hover:opacity-100 whitespace-nowrap cursor-pointer`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Theme</span>
              </button>
            </div>
          </div>

          {showCustomizerBar && (
            <div
              className={`grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-sm ${
                colorScheme === 'midnight-gold'
                  ? 'bg-[#1D1924]/85'
                  : 'bg-[#FFF9FA]/85'
              } border ${theme.hairline} text-xs font-ui backdrop-blur-sm`}
            >
              <label className="block space-y-1">
                <span className={`${theme.textMuted} font-semibold`}>Color Scheme</span>
                <select
                  value={colorScheme}
                  onChange={(e) =>
                    setColorScheme(e.target.value as ColorSchemeId)
                  }
                  className={`w-full px-0 py-1.5 bg-transparent border-b ${theme.hairline} ${theme.textPrimary} font-medium focus:outline-none`}
                >
                  {Object.entries(COLOR_SCHEMES).map(([id, s]) => (
                    <option key={id} value={id} className="text-[#241C14]">
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className={`${theme.textMuted} font-semibold`}>Typography Pairing</span>
                <select
                  value={fontPreset}
                  onChange={(e) =>
                    setFontPreset(e.target.value as FontPresetId)
                  }
                  className={`w-full px-0 py-1.5 bg-transparent border-b ${theme.hairline} ${theme.textPrimary} font-medium focus:outline-none`}
                >
                  <option value="royal-serif" className="text-[#241C14]">
                    Royal Serif (Cormorant)
                  </option>
                  <option value="classic-heritage" className="text-[#241C14]">
                    Heritage Palace (Cinzel)
                  </option>
                  <option value="modern-editorial" className="text-[#241C14]">
                    Editorial (Playfair)
                  </option>
                </select>
              </label>
              <label className="block space-y-1">
                <span className={`${theme.textMuted} font-semibold`}>Stationery Motif</span>
                <select
                  value={bgPattern}
                  onChange={(e) =>
                    setBgPattern(e.target.value as BackgroundPatternId)
                  }
                  className={`w-full px-0 py-1.5 bg-transparent border-b ${theme.hairline} ${theme.textPrimary} font-medium focus:outline-none`}
                >
                  <option value="palace-arch" className="text-[#241C14]">
                    Palace Courtyard
                  </option>
                  <option value="lotus-mandala" className="text-[#241C14]">
                    Lotus Mandala
                  </option>
                  <option value="silk-linen" className="text-[#241C14]">
                    Woven Silk Linen
                  </option>
                </select>
              </label>
            </div>
          )}

          {/* Golden-Hour Sky Centerpiece — Synchronized Entrance Cascade */}
          <div className="relative text-center space-y-5 my-auto pt-4 pb-14 sm:pb-20">
            {/* Subtle Glowing & Rotating Lotus Crest + Ganesha Crown Line Motif */}
            <div
              className={`dori-hero-cascade ${
                heroEntered ? 'is-entered' : ''
              } flex flex-col items-center justify-center gap-2`}
              style={{ '--delay': '80ms' } as React.CSSProperties}
            >
              <div className="relative inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20">
                <div
                  aria-hidden="true"
                  className="dori-lotus-glow absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(212,175,90,0.65) 0%, rgba(197,160,89,0.22) 55%, rgba(197,160,89,0) 76%)',
                  }}
                />
                <img
                  src={GENERATED_ASSETS.royalCrest}
                  alt="Lotus Wedding Crest"
                  referrerPolicy="no-referrer"
                  className="dori-lotus-spin relative z-10 w-13 h-13 sm:w-16 sm:h-16 object-cover rounded-full border border-[#C5A059]/75 shadow-[0_0_20px_rgba(197,160,89,0.45)]"
                />
              </div>
              <GaneshaLineCrest className={`w-10 h-10 ${theme.accentText}`} />
              <div
                className={`text-sm sm:text-base font-display font-semibold tracking-wide ${
                  colorScheme === 'midnight-gold' ? 'text-[#F5D27B]' : 'text-[#5A1830]'
                }`}
              >
                ॥ श्री गणेशाय नमः ॥
              </div>
              <div className={`flex items-center justify-center gap-3 text-xs font-ui font-semibold tracking-[0.18em] uppercase ${theme.accentText}`}>
                <span className="h-px w-6 sm:w-10 bg-[#9E6B2E]/65" />
                <span>{copy.invitationLead}</span>
                <span className="h-px w-6 sm:w-10 bg-[#9E6B2E]/65" />
              </div>
            </div>

            {loadingInvite ? (
              <div className={`text-sm font-medium ${theme.textPrimary}`}>
                Opening your personalized family invitation...
              </div>
            ) : activeInvite ? (
              <div
                className={`dori-hero-cascade ${
                  heroEntered ? 'is-entered' : ''
                } max-w-lg mx-auto py-2.5 border-y ${theme.hairline} space-y-1`}
                style={{ '--delay': '180ms' } as React.CSSProperties}
              >
                <div className={`text-xs font-ui font-semibold ${theme.accentText}`}>
                  Personal Invitation for {activeInvite.familyName}
                </div>
                <div className={`font-display text-xl sm:text-2xl font-semibold ${theme.textPrimary}`}>
                  {activeInvite.welcomeMessage ||
                    `Warmest Welcome, ${activeInvite.guestNames}`}
                </div>
              </div>
            ) : null}

            {/* Upright Serif Bride, Gold Italic Ampersand, Calligraphic Script Groom */}
            <div
              className={`dori-hero-cascade ${
                heroEntered ? 'is-entered' : ''
              } relative max-w-xl mx-auto`}
              style={{ '--delay': '240ms' } as React.CSSProperties}
            >
              <h1
                className="mx-auto leading-[0.98]"
                style={{
                  textShadow:
                    colorScheme === 'midnight-gold'
                      ? '0 2px 18px rgba(0, 0, 0, 0.55)'
                      : '0 2px 18px rgba(255, 249, 251, 0.9)',
                }}
              >
                <span
                  className={`block font-display font-medium tracking-tight ${
                    colorScheme === 'midnight-gold' ? 'text-[#FAF3E6]' : 'text-[#28111B]'
                  }`}
                  style={{ fontSize: 'clamp(3.2rem, 7.6vw, 5.4rem)' }}
                >
                  Anita
                </span>
                <span
                  className={`block font-display italic font-semibold text-2xl sm:text-3xl ${theme.accentText} my-1`}
                >
                  &amp;
                </span>
                <span
                  className={`block font-script font-normal ${
                    colorScheme === 'midnight-gold' ? 'text-[#F6B8D3]' : 'text-[#741B40]'
                  }`}
                  style={{ fontSize: 'clamp(4rem, 8.8vw, 6.6rem)' }}
                >
                  Atul
                </span>
              </h1>

              {/* Soaring Flying Sky Dove Accent */}
              <SkyDoveSvg className="dori-dove-glide w-10 sm:w-14 absolute right-1 sm:right-6 bottom-0 opacity-95 pointer-events-none" />
            </div>

            {/* Horizon Date, Place & Auspicious Dinner Line */}
            <div
              className={`dori-hero-cascade ${
                heroEntered ? 'is-entered' : ''
              } space-y-1.5 pt-1`}
              style={{
                '--delay': '360ms',
                textShadow:
                  colorScheme === 'midnight-gold'
                    ? '0 1px 10px rgba(0, 0, 0, 0.65)'
                    : '0 1px 12px rgba(255, 249, 251, 0.95)',
              } as React.CSSProperties}
            >
              <div
                className={`text-base sm:text-xl font-display font-semibold tracking-wide flex flex-wrap items-center justify-center gap-2 ${theme.textPrimary}`}
              >
                <span>Sunday, 31 January 2027</span>
                <span className="text-[#9E6B2E] text-sm">◆</span>
                <span>RP Garden, New Delhi</span>
              </div>
              <div className={`text-xs sm:text-sm font-ui font-medium inline-flex items-center justify-center gap-2 ${theme.textPrimary}`}>
                <Calendar className={`w-3.5 h-3.5 shrink-0 ${theme.accentText}`} />
                <span>{copy.dinnerLine.replace(/·/g, '◆')}</span>
              </div>
              <div className={`text-xs font-ui font-semibold tracking-widest ${theme.accentText}`}>
                {activeHashtag}
              </div>
            </div>

            <div
              className={`dori-hero-cascade ${
                heroEntered ? 'is-entered' : ''
              } flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2`}
              style={{ '--delay': '460ms' } as React.CSSProperties}
            >
              <button
                type="button"
                onClick={handleOpenFamilyEnvelopeSynced}
                className={`inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 ${theme.accentBg} text-white text-xs sm:text-sm font-ui font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shadow-sm cursor-pointer`}
              >
                <MailOpen className="w-3.5 h-3.5" />
                <span>Open Family Envelope</span>
              </button>
              <a
                href="#schedule"
                className={`inline-flex items-center gap-1.5 px-4 py-2 border-b ${theme.hairline} ${theme.textPrimary} text-xs sm:text-sm font-ui font-semibold hover:opacity-80 whitespace-nowrap`}
              >
                <span>{copy.navSchedule}</span>
              </a>
              <a
                href={PRIMARY_VENUE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-4 py-2 border-b ${theme.hairline} ${theme.textPrimary} text-xs sm:text-sm font-ui font-semibold hover:opacity-80 whitespace-nowrap`}
              >
                <MapPin className={`w-3.5 h-3.5 ${theme.accentText}`} />
                {copy.getDirections}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Synced Golden Silk Thread & Pearl Bridge Linking Hero to Family Wedding Envelope */}
      <div className="relative -mt-4 mb-2 flex flex-col items-center justify-center z-20 pointer-events-auto">
        <button
          type="button"
          onClick={handleOpenFamilyEnvelopeSynced}
          aria-label="Follow golden silk thread to open family wedding invitation envelope"
          className="group flex flex-col items-center gap-1.5 focus:outline-none cursor-pointer"
        >
          <span
            className={`text-xs font-ui font-semibold uppercase tracking-[0.2em] transition-colors ${theme.accentText}`}
          >
            {envelopeProgress > 0.55
              ? 'Family Invitation Unsealed'
              : 'Scroll to Unseal Family Envelope'}
          </span>

          {/* Vertical Silk Cord with Live Synced Descending Gold Pearl */}
          <div className="relative w-8 h-16 sm:h-20 flex items-start justify-center">
            <div
              className="w-px h-full"
              style={{
                background:
                  'linear-gradient(180deg, rgba(197,155,66,0.25) 0%, rgba(197,155,66,0.85) 55%, rgba(131,35,75,0.7) 100%)',
              }}
            />
            <div
              className="absolute top-0 w-3 h-3 rounded-full border border-[#FFF5DC] shadow-[0_0_12px_rgba(212,175,90,0.85)] transition-transform duration-150"
              style={{
                background:
                  'radial-gradient(circle at 35% 30%, #fffdf5 0%, #e4b95b 60%, #9b6c1d 100%)',
                transform: `translateY(${Math.round(
                  Math.min(1, Math.max(0, envelopeProgress)) * 46
                )}px) scale(${(1 + envelopeProgress * 0.25).toFixed(2)})`,
              }}
            />
            <ChevronDown
              className={`dori-thread-drop w-3.5 h-3.5 absolute bottom-0 ${theme.accentText} ${
                envelopeProgress > 0.45 ? 'opacity-0' : 'opacity-85'
              } transition-opacity duration-300`}
            />
          </div>
        </button>
      </div>

      <main className="max-w-6xl mx-auto px-4 sm:px-8 pb-16 space-y-20">
        {/* Chapter 1: Synced Dori Stitched 3D Silk Family Wedding Envelope */}
        <section
          id="family-envelope"
          ref={envelopeSectionRef}
          className="pt-1 scroll-mt-10"
        >
          <StitchedFamilyFolio
            activeInvite={activeInvite}
            brideLine={copy.brideLine}
            groomLine={copy.groomLine}
            requestPleasure={copy.requestPleasure}
            closingLine={copy.closingLine}
            welcomeBanner={globalSettings.welcomeBanner}
            externalOpenSignal={envelopeOpenSignal}
            onProgressChange={setEnvelopeProgress}
          />
        </section>

        <MughalArchDivider />

        {/* Chapter 2: Dori Pearl-Handled Date Folio & Live Countdown */}
        <RevealSection>
          <PearlDateFolio
            lang={lang}
            countdownTitle={copy.countdownTitle}
            labels={{
              days: copy.days,
              hours: copy.hours,
              minutes: copy.minutes,
              seconds: copy.seconds,
            }}
            hairlineClass={theme.hairline}
            accentTextClass={theme.accentText}
            mutedTextClass={theme.textMuted}
          />
        </RevealSection>

        <MughalArchDivider />

        {/* Illustrated Wedding Events Timeline (Reference-Inspired Layout) */}
        <RevealSection id="schedule" className="scroll-mt-24">
          <WeddingEventsTimeline
            events={displayedEvents}
            lang={lang}
            title={copy.scheduleTitle}
            subtitle={copy.scheduleSub}
            dressCodeLabel={copy.dressCodeLabel}
            getDirectionsLabel={copy.getDirections}
            textPrimaryClass={theme.textPrimary}
            textMutedClass={theme.textMuted}
            accentTextClass={theme.accentText}
            hairlineClass={theme.hairline}
            showToggleAll={Boolean(
              activeInvite &&
                activeInvite.invitedEvents.length < WEDDING_EVENTS.length
            )}
            showingAll={showAllEvents}
            onToggleAll={() => setShowAllEvents((v) => !v)}
          />
        </RevealSection>

        <MughalArchDivider />

        {/* Venue & Interactive Google Maps (Fixed RP Garden Location) */}
        <RevealSection id="venue" className="space-y-8 scroll-mt-24">
          <div className="space-y-2 max-w-2xl">
            <h2 className={`font-display text-3xl sm:text-4xl font-semibold ${theme.textPrimary}`}>
              {copy.venueTitle}
            </h2>
            <p className={`text-sm sm:text-base font-medium ${theme.textMuted}`}>
              {copy.venueSub}
            </p>
          </div>

          <VenueMapSection
            lang={lang}
            hairlineClass={theme.hairline}
            textPrimaryClass={theme.textPrimary}
            textMutedClass={theme.textMuted}
            accentBgClass={theme.accentBg}
            accentTextClass={theme.accentText}
            getDirectionsLabel={copy.getDirections}
          />
        </RevealSection>

        {/* Closing Blessing Line — Open Typographic Finale with Royal Floral & Bird Garden */}
        <RevealSection className={`relative pt-10 pb-2 text-center space-y-4 border-t ${theme.hairline} overflow-hidden`}>
          <div className={`text-xs font-ui font-semibold tracking-widest ${theme.accentText}`}>
            {activeHashtag} ◆ 31 January 2027
          </div>
          <p
            className={`font-script text-4xl sm:text-5xl lg:text-6xl ${
              colorScheme === 'midnight-gold' ? 'text-[#F6B8D3]' : 'text-[#741B40]'
            }`}
          >
            {copy.closingLine}
          </p>
          <p className={`text-sm font-medium ${theme.textPrimary}`}>
            RP Garden, Deepak Vihar Extn., Mohan Garden, Uttam Nagar, New Delhi 110059
          </p>
          <EmbroideredBirdGardenFooterSvg className="w-full max-w-4xl mx-auto h-24 sm:h-32 opacity-90 pt-2 pointer-events-none" />
        </RevealSection>
      </main>

      <footer className={`border-t ${theme.hairline} py-8 px-6`}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row flex-wrap items-center justify-between gap-4 text-xs font-ui font-medium">
          <span className={theme.textPrimary}>
            Anita &amp; Atul · Sunday, 31 January 2027 · {PRIMARY_VENUE.name}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href={PRIMARY_VENUE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${theme.textMuted} hover:underline`}
            >
              Google Maps Directions
            </a>
            <button
              type="button"
              onClick={() => setViewMode('admin')}
              className={`${theme.textMuted} hover:underline cursor-pointer`}
            >
              Host Console
            </button>
            <a
              href="https://github.com/kingplayz1"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 ${theme.accentText} hover:underline font-semibold`}
            >
              <span>Developed by Prince.B (github.com/kingplayz1)</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <WeddingAppContent />
    </ErrorBoundary>
  );
}

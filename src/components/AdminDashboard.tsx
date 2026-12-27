import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  LogIn,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { User } from 'firebase/auth';
import {
  ADMIN_EMAIL,
  BackgroundPatternId,
  ColorSchemeId,
  createInvitationAsAdmin,
  deleteInvitationAsAdmin,
  FontPresetId,
  InvitationDoc,
  LanguageCode,
  listAllInvitations,
  sanitizeInviteId,
  saveWeddingSettings,
  signInWithGoogle,
  signOutAdmin,
  WeddingSettingsDoc,
} from '../firebase';
import {
  COLOR_SCHEMES,
  SAMPLE_FAMILY_INVITES,
  WEDDING_EVENTS,
} from '../data/weddingData';

interface AdminDashboardProps {
  user: User | null;
  isAdmin: boolean;
  authReady: boolean;
  globalSettings: WeddingSettingsDoc;
  onGlobalSettingsSaved: (next: WeddingSettingsDoc) => void;
  onPreviewInvite: (inviteId: string) => void;
  onExitAdmin: () => void;
}

type AdminTab = 'overview' | 'invites' | 'personalize';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  user,
  isAdmin,
  authReady,
  globalSettings,
  onGlobalSettingsSaved,
  onPreviewInvite,
  onExitAdmin,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [invitations, setInvitations] = useState<InvitationDoc[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // New family invitation builder state
  const [newFamilyName, setNewFamilyName] = useState('');
  const [newGuestNames, setNewGuestNames] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newSide, setNewSide] = useState<'bride' | 'groom' | 'both'>('bride');
  const [newMaxGuests, setNewMaxGuests] = useState(4);
  const [newLang, setNewLang] = useState<LanguageCode>('en');
  const [newColorScheme, setNewColorScheme] =
    useState<ColorSchemeId>('ivory-gold');
  const [newFontPreset, setNewFontPreset] =
    useState<FontPresetId>('royal-serif');
  const [newBgPattern, setNewBgPattern] =
    useState<BackgroundPatternId>('palace-arch');
  const [newHashtag, setNewHashtag] = useState(globalSettings.weddingHashtag);
  const [newWelcome, setNewWelcome] = useState('');
  const [newFamilyMessage, setNewFamilyMessage] = useState('');
  const [newInvitedEvents, setNewInvitedEvents] = useState<string[]>(
    WEDDING_EVENTS.map((e) => e.id)
  );
  const [creatingInvite, setCreatingInvite] = useState(false);

  // Global settings editor state
  const [settingsDraft, setSettingsDraft] = useState<WeddingSettingsDoc>(
    globalSettings
  );
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    setSettingsDraft(globalSettings);
  }, [globalSettings]);

  const loadInvitations = React.useCallback(async () => {
    if (!authReady || !isAdmin) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const list = await listAllInvitations();
      setInvitations(list);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Failed to load invitations.'
      );
    } finally {
      setLoading(false);
    }
  }, [authReady, isAdmin]);

  useEffect(() => {
    void loadInvitations();
  }, [loadInvitations]);

  const stats = useMemo(() => {
    const totalInvitationsSent = invitations.length;
    const totalGuestsInvited = invitations.reduce(
      (sum, i) => sum + (i.maxGuests || 0),
      0
    );
    const confirmedInvites = invitations.filter(
      (i) => i.rsvpStatus === 'confirmed'
    );
    const confirmedGuests = confirmedInvites.reduce(
      (sum, i) => sum + (i.attendingCount || 0),
      0
    );
    const pendingResponses = invitations.filter(
      (i) => i.rsvpStatus === 'pending'
    ).length;
    const declinedInvitations = invitations.filter(
      (i) => i.rsvpStatus === 'declined'
    ).length;
    const checkedInInvites = invitations.filter((i) => i.checkedIn);
    const checkedInGuests = checkedInInvites.reduce(
      (sum, i) => sum + (i.checkedInCount || 0),
      0
    );

    const eventAttendance = WEDDING_EVENTS.map((ev) => {
      const attendingForEvent = confirmedInvites.filter((inv) =>
        inv.attendingEvents?.includes(ev.id)
      );
      const guestHeads = attendingForEvent.reduce(
        (sum, inv) => sum + (inv.attendingCount || 0),
        0
      );
      return {
        event: ev,
        familyCount: attendingForEvent.length,
        guestHeads,
      };
    });

    const guestMessages = invitations.filter(
      (i) => i.guestMessage && i.guestMessage.trim().length > 0
    );

    return {
      totalInvitationsSent,
      totalGuestsInvited,
      confirmedInvitesCount: confirmedInvites.length,
      confirmedGuests,
      pendingResponses,
      declinedInvitations,
      checkedInFamilies: checkedInInvites.length,
      checkedInGuests,
      eventAttendance,
      guestMessages,
    };
  }, [invitations]);

  const filteredInvitations = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return invitations;
    return invitations.filter(
      (inv) =>
        inv.familyName.toLowerCase().includes(q) ||
        inv.guestNames.toLowerCase().includes(q) ||
        inv.inviteId.toLowerCase().includes(q)
    );
  }, [invitations, searchTerm]);

  const handleSeedDemoInvites = async () => {
    setErrorMsg(null);
    setStatusNotice(null);
    setLoading(true);
    try {
      for (const sample of SAMPLE_FAMILY_INVITES) {
        await createInvitationAsAdmin(sample);
      }
      await loadInvitations();
      setStatusNotice('Loaded 3 sample personalized family invitations.');
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to create sample invites.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCreateInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFamilyName.trim()) return;
    setCreatingInvite(true);
    setErrorMsg(null);
    setStatusNotice(null);
    try {
      const inviteId = sanitizeInviteId(newSlug || newFamilyName);
      await createInvitationAsAdmin({
        inviteId,
        familyName: newFamilyName.trim(),
        guestNames: newGuestNames.trim() || newFamilyName.trim(),
        side: newSide,
        welcomeMessage:
          newWelcome.trim() || `Warmest Welcome to ${newFamilyName.trim()}`,
        familyMessage: newFamilyMessage.trim(),
        language: newLang,
        colorScheme: newColorScheme,
        fontPreset: newFontPreset,
        backgroundPattern: newBgPattern,
        weddingHashtag: newHashtag.trim() || globalSettings.weddingHashtag,
        invitedEvents: newInvitedEvents,
        maxGuests: newMaxGuests,
        rsvpStatus: 'pending',
        attendingCount: 0,
        attendingEvents: [],
        dietaryNotes: '',
        guestMessage: '',
        checkedIn: false,
        checkedInCount: 0,
        isSelfRsvp: false,
      });
      setNewFamilyName('');
      setNewGuestNames('');
      setNewSlug('');
      setNewWelcome('');
      setNewFamilyMessage('');
      await loadInvitations();
      setStatusNotice(`Created personalized invitation link for ${inviteId}.`);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Failed to create invitation.'
      );
    } finally {
      setCreatingInvite(false);
    }
  };

  const handleDeleteInvite = async (inviteId: string) => {
    setErrorMsg(null);
    try {
      await deleteInvitationAsAdmin(inviteId);
      setInvitations((prev) => prev.filter((i) => i.inviteId !== inviteId));
      setStatusNotice(`Removed invitation ${inviteId}.`);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Failed to delete invitation.'
      );
    }
  };

  const handleSaveGlobalSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setErrorMsg(null);
    setStatusNotice(null);
    try {
      await saveWeddingSettings({
        weddingHashtag: settingsDraft.weddingHashtag,
        defaultLanguage: settingsDraft.defaultLanguage,
        colorScheme: settingsDraft.colorScheme,
        fontPreset: settingsDraft.fontPreset,
        backgroundPattern: settingsDraft.backgroundPattern,
        welcomeBanner: settingsDraft.welcomeBanner,
        customAudioUrl: settingsDraft.customAudioUrl,
      });
      onGlobalSettingsSaved(settingsDraft);
      setStatusNotice('Wedding appearance and invitation defaults updated.');
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to save settings.'
      );
    } finally {
      setSavingSettings(false);
    }
  };

  const copyInviteLink = (inviteId: string) => {
    const url = `${window.location.origin}/?invite=${encodeURIComponent(
      inviteId
    )}`;
    void navigator.clipboard?.writeText(url);
    setCopiedId(inviteId);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#FBF8F1] text-[#241C14] flex items-center justify-center p-6">
        <div className="text-sm font-ui text-[#665642]">
          Verifying host session...
        </div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-[#FBF8F1] text-[#241C14] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-[#E6DEC8] p-8 space-y-5">
          <div className="space-y-1">
            <div className="text-xs font-ui text-[#9A7223]">
              Anita & Atul · Host Administration
            </div>
            <h1 className="font-display text-3xl font-semibold">
              Wedding Host Console
            </h1>
          </div>
          <p className="text-sm text-[#665642] leading-relaxed">
            Sign in with the authorized host Google account ({ADMIN_EMAIL}) to
            view family invitation analytics, personalized family links, and
            global wedding theme settings.
          </p>
          {user && !isAdmin && (
            <div className="p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs font-ui">
              Signed in as {user.email}, which does not have host admin access.
            </div>
          )}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#9A7223] text-white text-sm font-ui font-medium hover:bg-[#825E1B] transition-colors"
            >
              <LogIn className="w-4 h-4" />
              Sign in with Google
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              className="px-4 py-2.5 border border-[#E6DEC8] text-sm font-ui text-[#241C14] hover:bg-[#F4EFE3] transition-colors"
            >
              Return to Invitation
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#241C14] font-ui">
      <header className="bg-white border-b border-[#E6DEC8] px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <button
              type="button"
              onClick={onExitAdmin}
              className="font-display text-2xl font-semibold text-[#241C14] whitespace-nowrap shrink-0"
            >
              Anita &amp; Atul
            </button>
            <nav className="flex items-center gap-1 bg-[#F4EFE3] p-1 border border-[#E6DEC8]">
              {(
                [
                  { id: 'overview', label: 'Analytics' },
                  { id: 'invites', label: 'Family Links' },
                  { id: 'personalize', label: 'Design & Music' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === tab.id
                      ? 'bg-white text-[#241C14] shadow-sm'
                      : 'text-[#665642] hover:text-[#241C14]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => void loadInvitations()}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#E6DEC8] text-xs font-medium text-[#241C14] hover:bg-[#F4EFE3] whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              className="px-4 py-2 bg-[#9A7223] text-white text-xs font-medium hover:bg-[#825E1B] whitespace-nowrap"
            >
              View Invitation
            </button>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              title="Sign Out"
              className="p-2 border border-[#E6DEC8] text-[#665642] hover:text-[#241C14]"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {errorMsg && (
          <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 text-xs">
            {errorMsg}
          </div>
        )}
        {statusNotice && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusNotice}</span>
          </div>
        )}

        {/* OVERVIEW ANALYTICS TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl font-semibold">
                  Wedding RSVP &amp; Attendance Summary
                </h1>
                <p className="text-sm text-[#665642]">
                  Real-time overview across all personalized family invitations and
                  walk-in RSVPs.
                </p>
              </div>
              {invitations.length === 0 && (
                <button
                  type="button"
                  onClick={() => void handleSeedDemoInvites()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#9A7223] text-white text-xs font-medium hover:bg-[#825E1B]"
                >
                  <Sparkles className="w-4 h-4" />
                  Load Sample Family Invites
                </button>
              )}
            </div>

            {/* 5 Core Admin KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {[
                {
                  label: 'Total Invitations Sent',
                  value: stats.totalInvitationsSent,
                },
                {
                  label: 'Total Guests Invited',
                  value: stats.totalGuestsInvited,
                },
                {
                  label: 'Confirmed Guests',
                  value: stats.confirmedGuests,
                },
                {
                  label: 'Pending Responses',
                  value: stats.pendingResponses,
                },
                {
                  label: 'Declined Invitations',
                  value: stats.declinedInvitations,
                },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="bg-white border border-[#E6DEC8] p-5 space-y-1.5"
                >
                  <div className="text-xs text-[#665642]">{kpi.label}</div>
                  <div className="font-display text-3xl font-semibold tabular-nums text-[#241C14]">
                    {kpi.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Event-wise Attendance */}
              <div className="lg:col-span-7 bg-white border border-[#E6DEC8] p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-[#E6DEC8] pb-3">
                  <h2 className="font-display text-2xl font-semibold">
                    Event-wise Attendance
                  </h2>
                  <span className="text-xs text-[#665642] tabular-nums">
                    {stats.confirmedInvitesCount} Confirmed Families
                  </span>
                </div>
                <div className="space-y-4">
                  {stats.eventAttendance.map((row) => {
                    const pct =
                      stats.confirmedGuests > 0
                        ? Math.round(
                            (row.guestHeads / stats.confirmedGuests) * 100
                          )
                        : 0;
                    return (
                      <div key={row.event.id} className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-[#241C14]">
                            {row.event.title.en}
                          </span>
                          <span className="text-xs text-[#665642] tabular-nums">
                            {row.guestHeads} guests · {row.familyCount} families
                          </span>
                        </div>
                        <div className="h-2 bg-[#F4EFE3] overflow-hidden">
                          <div
                            className="h-full bg-[#9A7223] transition-all"
                            style={{ width: `${Math.min(100, pct)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Guest Messages & Blessings */}
              <div className="lg:col-span-5 bg-white border border-[#E6DEC8] p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-[#E6DEC8] pb-3">
                  <h2 className="font-display text-2xl font-semibold">
                    Guest Messages
                  </h2>
                  <span className="text-xs text-[#665642] tabular-nums">
                    {stats.guestMessages.length} Notes
                  </span>
                </div>
                {stats.guestMessages.length === 0 ? (
                  <p className="text-sm text-[#665642] py-8 text-center">
                    Blessings submitted by guests in their RSVP will appear here.
                  </p>
                ) : (
                  <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                    {stats.guestMessages.map((inv) => (
                      <div
                        key={inv.inviteId}
                        className="p-4 bg-[#FBF8F1] border border-[#E6DEC8] space-y-1"
                      >
                        <div className="flex items-center justify-between text-xs text-[#665642]">
                          <span className="font-semibold text-[#241C14]">
                            {inv.familyName}
                          </span>
                          <span>
                            {inv.rsvpStatus === 'confirmed'
                              ? 'Confirmed'
                              : inv.rsvpStatus === 'declined'
                              ? 'Declined'
                              : 'Pending'}
                          </span>
                        </div>
                        <p className="text-sm text-[#241C14] leading-relaxed">
                          “{inv.guestMessage}”
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* PERSONALIZED FAMILY INVITATION LINKS TAB */}
        {activeTab === 'invites' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleCreateInvite}
              className="lg:col-span-5 bg-white border border-[#E6DEC8] p-6 space-y-4"
            >
              <div className="border-b border-[#E6DEC8] pb-3">
                <h2 className="font-display text-2xl font-semibold">
                  Create Family Invitation Link
                </h2>
                <p className="text-xs text-[#665642]">
                  Generate a custom URL with bespoke message, theme, language,
                  and event list.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-[#665642]">Family Name</span>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={newFamilyName}
                    onChange={(e) => setNewFamilyName(e.target.value)}
                    placeholder="e.g., Bansal Parivar"
                    className="w-full px-3 py-2 border border-[#E6DEC8] text-sm"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#665642]">
                    Custom Link Slug
                  </span>
                  <input
                    type="text"
                    maxLength={64}
                    value={newSlug}
                    onChange={(e) => setNewSlug(e.target.value)}
                    placeholder="bansal-parivar"
                    className="w-full px-3 py-2 border border-[#E6DEC8] text-sm font-code"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs text-[#665642]">
                  Personalised Guest Names
                </span>
                <input
                  type="text"
                  maxLength={200}
                  value={newGuestNames}
                  onChange={(e) => setNewGuestNames(e.target.value)}
                  placeholder="Shri Suresh Bansal, Smt. Sunita Bansal & Family"
                  className="w-full px-3 py-2 border border-[#E6DEC8] text-sm"
                />
              </label>

              <div className="grid grid-cols-3 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-[#665642]">Side</span>
                  <select
                    value={newSide}
                    onChange={(e) =>
                      setNewSide(e.target.value as 'bride' | 'groom' | 'both')
                    }
                    className="w-full px-2.5 py-2 border border-[#E6DEC8] text-xs bg-white"
                  >
                    <option value="bride">Bride</option>
                    <option value="groom">Groom</option>
                    <option value="both">Both</option>
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#665642]">Max Guests</span>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={newMaxGuests}
                    onChange={(e) => setNewMaxGuests(Number(e.target.value))}
                    className="w-full px-2.5 py-2 border border-[#E6DEC8] text-xs tabular-nums"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#665642]">Language</span>
                  <select
                    value={newLang}
                    onChange={(e) => setNewLang(e.target.value as LanguageCode)}
                    className="w-full px-2.5 py-2 border border-[#E6DEC8] text-xs bg-white"
                  >
                    <option value="en">English</option>
                    <option value="hi">Hindi (हिन्दी)</option>
                    <option value="gu">Gujarati (ગુજરાતી)</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-[#665642]">Color Theme</span>
                  <select
                    value={newColorScheme}
                    onChange={(e) =>
                      setNewColorScheme(e.target.value as ColorSchemeId)
                    }
                    className="w-full px-2 py-2 border border-[#E6DEC8] text-xs bg-white"
                  >
                    {Object.entries(COLOR_SCHEMES).map(([id, s]) => (
                      <option key={id} value={id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#665642]">Font Style</span>
                  <select
                    value={newFontPreset}
                    onChange={(e) =>
                      setNewFontPreset(e.target.value as FontPresetId)
                    }
                    className="w-full px-2 py-2 border border-[#E6DEC8] text-xs bg-white"
                  >
                    <option value="royal-serif">Royal Serif</option>
                    <option value="classic-heritage">Heritage Cinzel</option>
                    <option value="modern-editorial">Editorial Playfair</option>
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#665642]">Background</span>
                  <select
                    value={newBgPattern}
                    onChange={(e) =>
                      setNewBgPattern(e.target.value as BackgroundPatternId)
                    }
                    className="w-full px-2 py-2 border border-[#E6DEC8] text-xs bg-white"
                  >
                    <option value="palace-arch">Palace Arch</option>
                    <option value="lotus-mandala">Lotus Mandala</option>
                    <option value="silk-linen">Silk Linen</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs text-[#665642]">Custom Hashtag</span>
                <input
                  type="text"
                  maxLength={60}
                  value={newHashtag}
                  onChange={(e) => setNewHashtag(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E6DEC8] text-sm"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs text-[#665642]">
                  Custom Welcome Headline
                </span>
                <input
                  type="text"
                  maxLength={400}
                  value={newWelcome}
                  onChange={(e) => setNewWelcome(e.target.value)}
                  placeholder="Warmest Welcome to the Bansal Family"
                  className="w-full px-3 py-2 border border-[#E6DEC8] text-sm"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs text-[#665642]">
                  Family-Specific Message
                </span>
                <textarea
                  rows={2}
                  maxLength={600}
                  value={newFamilyMessage}
                  onChange={(e) => setNewFamilyMessage(e.target.value)}
                  placeholder="Personal note for this family..."
                  className="w-full px-3 py-2 border border-[#E6DEC8] text-sm"
                />
              </label>

              <div className="space-y-1.5">
                <span className="text-xs text-[#665642] block">
                  Personalised Event Schedule (Events Included)
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {WEDDING_EVENTS.map((ev) => {
                    const included = newInvitedEvents.includes(ev.id);
                    return (
                      <label
                        key={ev.id}
                        className="flex items-center gap-2 text-xs text-[#241C14] py-1"
                      >
                        <input
                          type="checkbox"
                          checked={included}
                          onChange={() =>
                            setNewInvitedEvents((prev) =>
                              prev.includes(ev.id)
                                ? prev.filter((x) => x !== ev.id)
                                : [...prev, ev.id]
                            )
                          }
                          className="accent-[#9A7223]"
                        />
                        <span className="truncate">{ev.title.en}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                disabled={creatingInvite}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#9A7223] text-white text-xs font-medium hover:bg-[#825E1B] disabled:opacity-50"
              >
                <Plus className="w-4 h-4" />
                {creatingInvite
                  ? 'Creating Invitation...'
                  : 'Create Personalized Link'}
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-[#E6DEC8] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6DEC8] pb-3">
                <h2 className="font-display text-2xl font-semibold">
                  Issued Invitations &amp; RSVPs
                </h2>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-[#665642]" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search family..."
                      className="pl-8 pr-3 py-1.5 border border-[#E6DEC8] text-xs"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleSeedDemoInvites()}
                    className="px-3 py-1.5 border border-[#E6DEC8] text-xs text-[#241C14] hover:bg-[#F4EFE3]"
                  >
                    Seed 3 Families
                  </button>
                </div>
              </div>

              {filteredInvitations.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#665642]">
                  No invitations found. Create a family link on the left or load
                  sample family links.
                </div>
              ) : (
                <div className="divide-y divide-[#E6DEC8]">
                  {filteredInvitations.map((inv) => (
                    <div
                      key={inv.inviteId}
                      className="py-4 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[#241C14]">
                          <span>{inv.familyName}</span>
                          <span className="text-xs font-normal text-[#665642]">
                            · {inv.language.toUpperCase()}
                          </span>
                          <span className="text-xs font-normal text-[#665642]">
                            ·{' '}
                            {inv.rsvpStatus === 'confirmed'
                              ? `Confirmed (${inv.attendingCount})`
                              : inv.rsvpStatus === 'declined'
                              ? 'Declined'
                              : 'Pending'}
                          </span>
                          {inv.checkedIn && (
                            <span className="text-xs font-medium text-emerald-700">
                              · Checked In ({inv.checkedInCount})
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-[#665642] truncate">
                          {inv.guestNames} · /{inv.inviteId} ·{' '}
                          {inv.invitedEvents.length} events
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => copyInviteLink(inv.inviteId)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#E6DEC8] text-xs hover:bg-[#F4EFE3]"
                        >
                          {copiedId === inv.inviteId ? (
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          {copiedId === inv.inviteId ? 'Copied' : 'Copy Link'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onPreviewInvite(inv.inviteId)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#E6DEC8] text-xs hover:bg-[#F4EFE3]"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Open
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteInvite(inv.inviteId)}
                          title="Delete Invitation"
                          className="p-1.5 border border-[#E6DEC8] text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* GLOBAL PERSONALIZATION & MUSIC TAB */}
        {activeTab === 'personalize' && (
          <form
            onSubmit={handleSaveGlobalSettings}
            className="max-w-3xl bg-white border border-[#E6DEC8] p-6 sm:p-8 space-y-5"
          >
            <div className="border-b border-[#E6DEC8] pb-3">
              <h2 className="font-display text-2xl font-semibold">
                Global Royal Theme, Typography &amp; Music
              </h2>
              <p className="text-xs text-[#665642]">
                Configure default invitation aesthetics for guests opening the
                main wedding link.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs text-[#665642]">Wedding Hashtag</span>
                <input
                  type="text"
                  maxLength={60}
                  value={settingsDraft.weddingHashtag}
                  onChange={(e) =>
                    setSettingsDraft((s) => ({
                      ...s,
                      weddingHashtag: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E6DEC8] text-sm"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs text-[#665642]">
                  Default Language
                </span>
                <select
                  value={settingsDraft.defaultLanguage}
                  onChange={(e) =>
                    setSettingsDraft((s) => ({
                      ...s,
                      defaultLanguage: e.target.value as LanguageCode,
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E6DEC8] text-sm bg-white"
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi (हिन्दी)</option>
                  <option value="gu">Gujarati (ગુજરાતી)</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs text-[#665642]">Color Scheme</span>
                <select
                  value={settingsDraft.colorScheme}
                  onChange={(e) =>
                    setSettingsDraft((s) => ({
                      ...s,
                      colorScheme: e.target.value as ColorSchemeId,
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E6DEC8] text-sm bg-white"
                >
                  {Object.entries(COLOR_SCHEMES).map(([id, scheme]) => (
                    <option key={id} value={id}>
                      {scheme.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs text-[#665642]">Font Pairing</span>
                <select
                  value={settingsDraft.fontPreset}
                  onChange={(e) =>
                    setSettingsDraft((s) => ({
                      ...s,
                      fontPreset: e.target.value as FontPresetId,
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E6DEC8] text-sm bg-white"
                >
                  <option value="royal-serif">
                    Royal Serif (Cormorant Garamond + Lora)
                  </option>
                  <option value="classic-heritage">
                    Heritage Palace (Cinzel + Plus Jakarta Sans)
                  </option>
                  <option value="modern-editorial">
                    Editorial Classic (Playfair Display + Plus Jakarta Sans)
                  </option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs text-[#665642]">
                  Stationery Background Motif
                </span>
                <select
                  value={settingsDraft.backgroundPattern}
                  onChange={(e) =>
                    setSettingsDraft((s) => ({
                      ...s,
                      backgroundPattern: e.target.value as BackgroundPatternId,
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E6DEC8] text-sm bg-white"
                >
                  <option value="palace-arch">Palace Courtyard Texture</option>
                  <option value="lotus-mandala">Lotus Mandala Motif</option>
                  <option value="silk-linen">Woven Silk Linen</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs text-[#665642]">
                  Custom MP3 Audio URL (Optional)
                </span>
                <input
                  type="url"
                  maxLength={500}
                  value={settingsDraft.customAudioUrl || ''}
                  onChange={(e) =>
                    setSettingsDraft((s) => ({
                      ...s,
                      customAudioUrl: e.target.value,
                    }))
                  }
                  placeholder="https://.../jashn-e-bahara.mp3 (defaults to built-in instrumental)"
                  className="w-full px-3 py-2 border border-[#E6DEC8] text-sm"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-xs text-[#665642]">
                Default Welcome Message
              </span>
              <input
                type="text"
                maxLength={300}
                value={settingsDraft.welcomeBanner}
                onChange={(e) =>
                  setSettingsDraft((s) => ({
                    ...s,
                    welcomeBanner: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 border border-[#E6DEC8] text-sm"
              />
            </label>

            <button
              type="submit"
              disabled={savingSettings}
              className="px-6 py-2.5 bg-[#9A7223] text-white text-xs font-medium hover:bg-[#825E1B] disabled:opacity-50"
            >
              {savingSettings ? 'Saving Defaults...' : 'Save Wedding Settings'}
            </button>
          </form>
        )}
      </main>
    </div>
  );
};

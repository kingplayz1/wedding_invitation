import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  orderBy,
  limit,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export const ADMIN_EMAIL = 'bhaktaprince008@gmail.com';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export type LanguageCode = 'en' | 'hi' | 'gu';
export type ColorSchemeId =
  | 'ivory-gold'
  | 'royal-maroon'
  | 'emerald-sand'
  | 'midnight-gold';
export type FontPresetId =
  | 'royal-serif'
  | 'classic-heritage'
  | 'modern-editorial';
export type BackgroundPatternId =
  | 'palace-arch'
  | 'lotus-mandala'
  | 'silk-linen';
export type RsvpStatus = 'pending' | 'confirmed' | 'declined';

export interface WeddingSettingsDoc {
  weddingHashtag: string;
  defaultLanguage: LanguageCode;
  colorScheme: ColorSchemeId;
  fontPreset: FontPresetId;
  backgroundPattern: BackgroundPatternId;
  welcomeBanner: string;
  customAudioUrl?: string;
  updatedAt?: Timestamp;
}

export interface InvitationDoc {
  inviteId: string;
  familyName: string;
  guestNames: string;
  side: 'bride' | 'groom' | 'both';
  welcomeMessage: string;
  familyMessage: string;
  language: LanguageCode;
  colorScheme: ColorSchemeId;
  fontPreset: FontPresetId;
  backgroundPattern: BackgroundPatternId;
  weddingHashtag: string;
  invitedEvents: string[];
  maxGuests: number;
  rsvpStatus: RsvpStatus;
  attendingCount: number;
  attendingEvents: string[];
  dietaryNotes: string;
  guestMessage: string;
  checkedIn: boolean;
  checkedInCount: number;
  checkedInAt?: string;
  isSelfRsvp: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

const VALID_ID_REGEX = /^[a-zA-Z0-9_\-]+$/;

export function sanitizeInviteId(raw: string): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_\-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  if (cleaned.length >= 2 && VALID_ID_REGEX.test(cleaned)) {
    return cleaned;
  }
  return `guest-${Date.now().toString(36)}`;
}

export function subscribeToAuth(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

export async function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export async function signOutAdmin() {
  return signOut(auth);
}

export async function checkIsAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email === ADMIN_EMAIL) return true;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function fetchWeddingSettings(): Promise<WeddingSettingsDoc | null> {
  const path = 'weddingSettings/main';
  try {
    const snap = await getDoc(doc(db, 'weddingSettings', 'main'));
    if (!snap.exists()) return null;
    return snap.data() as WeddingSettingsDoc;
  } catch (error) {
    // Public read on non-existent or offline doc returns null unless permission error
    if (error instanceof Error && error.message.includes('permission')) {
      handleFirestoreError(error, OperationType.GET, path);
    }
    return null;
  }
}

export async function saveWeddingSettings(
  settings: Omit<WeddingSettingsDoc, 'updatedAt'>
): Promise<void> {
  const path = 'weddingSettings/main';
  try {
    const payload: Record<string, unknown> = {
      weddingHashtag: settings.weddingHashtag.slice(0, 60),
      defaultLanguage: settings.defaultLanguage,
      colorScheme: settings.colorScheme,
      fontPreset: settings.fontPreset,
      backgroundPattern: settings.backgroundPattern,
      welcomeBanner: settings.welcomeBanner.slice(0, 300),
      updatedAt: serverTimestamp(),
    };
    if (settings.customAudioUrl && settings.customAudioUrl.trim()) {
      payload.customAudioUrl = settings.customAudioUrl.trim().slice(0, 500);
    }
    await setDoc(doc(db, 'weddingSettings', 'main'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchInvitationById(
  inviteId: string
): Promise<InvitationDoc | null> {
  if (!inviteId || !VALID_ID_REGEX.test(inviteId) || inviteId.length < 2 || inviteId.length > 64) {
    return null;
  }
  const path = `invitations/${inviteId}`;
  try {
    const snap = await getDoc(doc(db, 'invitations', inviteId));
    if (!snap.exists()) return null;
    return snap.data() as InvitationDoc;
  } catch (error) {
    if (error instanceof Error && error.message.includes('permission')) {
      handleFirestoreError(error, OperationType.GET, path);
    }
    return null;
  }
}

export async function listAllInvitations(): Promise<InvitationDoc[]> {
  const path = 'invitations';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(200)
    );
    const snaps = await getDocs(q);
    return snaps.docs.map((d) => d.data() as InvitationDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createInvitationAsAdmin(
  invite: Omit<InvitationDoc, 'createdAt' | 'updatedAt' | 'checkedInAt'>
): Promise<void> {
  const safeId = sanitizeInviteId(invite.inviteId);
  const path = `invitations/${safeId}`;
  try {
    await setDoc(doc(db, 'invitations', safeId), {
      inviteId: safeId,
      familyName: invite.familyName.trim().slice(0, 120) || 'Honoured Family',
      guestNames: invite.guestNames.trim().slice(0, 200) || invite.familyName.trim().slice(0, 200),
      side: invite.side,
      welcomeMessage: invite.welcomeMessage.slice(0, 400),
      familyMessage: invite.familyMessage.slice(0, 600),
      language: invite.language,
      colorScheme: invite.colorScheme,
      fontPreset: invite.fontPreset,
      backgroundPattern: invite.backgroundPattern,
      weddingHashtag: invite.weddingHashtag.slice(0, 60),
      invitedEvents: invite.invitedEvents.slice(0, 10),
      maxGuests: Math.min(20, Math.max(1, Math.round(invite.maxGuests))),
      rsvpStatus: invite.rsvpStatus,
      attendingCount: Math.min(20, Math.max(0, Math.round(invite.attendingCount))),
      attendingEvents: invite.attendingEvents.slice(0, 10),
      dietaryNotes: invite.dietaryNotes.slice(0, 200),
      guestMessage: invite.guestMessage.slice(0, 500),
      checkedIn: Boolean(invite.checkedIn),
      checkedInCount: Math.min(20, Math.max(0, Math.round(invite.checkedInCount))),
      isSelfRsvp: Boolean(invite.isSelfRsvp),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function submitGuestRsvpUpdate(
  inviteId: string,
  maxGuests: number,
  payload: {
    rsvpStatus: 'confirmed' | 'declined';
    attendingCount: number;
    attendingEvents: string[];
    dietaryNotes: string;
    guestMessage: string;
  }
): Promise<void> {
  const path = `invitations/${inviteId}`;
  try {
    const boundedCount =
      payload.rsvpStatus === 'declined'
        ? 0
        : Math.min(maxGuests, Math.max(1, Math.round(payload.attendingCount)));
    await updateDoc(doc(db, 'invitations', inviteId), {
      rsvpStatus: payload.rsvpStatus,
      attendingCount: boundedCount,
      attendingEvents:
        payload.rsvpStatus === 'declined'
          ? []
          : payload.attendingEvents.slice(0, 10),
      dietaryNotes: payload.dietaryNotes.trim().slice(0, 200),
      guestMessage: payload.guestMessage.trim().slice(0, 500),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function createWalkInGuestRsvp(payload: {
  familyName: string;
  guestNames: string;
  side: 'bride' | 'groom' | 'both';
  language: LanguageCode;
  colorScheme: ColorSchemeId;
  fontPreset: FontPresetId;
  backgroundPattern: BackgroundPatternId;
  weddingHashtag: string;
  invitedEvents: string[];
  rsvpStatus: 'confirmed' | 'declined';
  attendingCount: number;
  attendingEvents: string[];
  dietaryNotes: string;
  guestMessage: string;
}): Promise<string> {
  const slugBase = sanitizeInviteId(payload.familyName).slice(0, 42);
  const inviteId = `${slugBase}-${Date.now().toString(36).slice(-5)}`;
  const path = `invitations/${inviteId}`;
  try {
    const boundedCount =
      payload.rsvpStatus === 'declined'
        ? 0
        : Math.min(20, Math.max(1, Math.round(payload.attendingCount)));
    await setDoc(doc(db, 'invitations', inviteId), {
      inviteId,
      familyName: payload.familyName.trim().slice(0, 120) || 'Guest Family',
      guestNames: payload.guestNames.trim().slice(0, 200) || payload.familyName.trim().slice(0, 200),
      side: payload.side,
      welcomeMessage: '',
      familyMessage: '',
      language: payload.language,
      colorScheme: payload.colorScheme,
      fontPreset: payload.fontPreset,
      backgroundPattern: payload.backgroundPattern,
      weddingHashtag: payload.weddingHashtag.slice(0, 60),
      invitedEvents: payload.invitedEvents.slice(0, 10),
      maxGuests: Math.max(boundedCount, 4),
      rsvpStatus: payload.rsvpStatus,
      attendingCount: boundedCount,
      attendingEvents:
        payload.rsvpStatus === 'declined'
          ? []
          : payload.attendingEvents.slice(0, 10),
      dietaryNotes: payload.dietaryNotes.trim().slice(0, 200),
      guestMessage: payload.guestMessage.trim().slice(0, 500),
      checkedIn: false,
      checkedInCount: 0,
      isSelfRsvp: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return inviteId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function checkInGuestAsAdmin(
  inviteId: string,
  checkedInCount: number
): Promise<void> {
  const path = `invitations/${inviteId}`;
  try {
    await updateDoc(doc(db, 'invitations', inviteId), {
      checkedIn: true,
      checkedInCount: Math.min(20, Math.max(1, Math.round(checkedInCount))),
      checkedInAt: new Date().toISOString().slice(0, 64),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInvitationAsAdmin(inviteId: string): Promise<void> {
  const path = `invitations/${inviteId}`;
  try {
    await deleteDoc(doc(db, 'invitations', inviteId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

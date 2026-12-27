# Firestore Security Specification

## 1. Data Invariants
1. `weddingSettings/main` may be read publicly (`get` only) to render couple invitation defaults, and may ONLY be created or updated by a verified admin (`isAdmin()`).
2. `invitations/{inviteId}` requires `isValidId(inviteId)` on every single-document operation (`get`, `create`, `update`, `delete`).
3. Only `isAdmin()` can `list` all invitations, `delete` invitations, create pre-issued family invitations (`isSelfRsvp == false`), or mark `checkedIn` / `checkedInCount` / `checkedInAt` at the venue QR check-in desk.
4. A guest opening their unique invitation link (`/invitations/{inviteId}`) may `get` that single document and may `update` ONLY the RSVP response fields (`rsvpStatus`, `attendingCount`, `attendingEvents`, `dietaryNotes`, `guestMessage`, `updatedAt`) when `checkedIn == false`.
5. A walk-in / general guest submitting a new RSVP may `create` a document with `isSelfRsvp == true`, `checkedIn == false`, `checkedInCount == 0`, `rsvpStatus in ['confirmed', 'declined']`, and server-enforced `createdAt == request.time && updatedAt == request.time`.
6. `/admins/{uid}` is strictly readable and writable only by verified admins.

## 2. Dirty Dozen Attack Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated `list` on `/invitations` to scrape all guest names and messages -> DENIED (only `isAdmin()` can list).
2. Unauthenticated `create` on `/invitations` with `isSelfRsvp: false` to spoof an official host invite -> DENIED.
3. Unauthenticated `create` on `/invitations` with `checkedIn: true` to forge venue check-in -> DENIED.
4. Unauthenticated `create` on `/invitations` with a shadow field `isAdmin: true` -> DENIED (`hasOnly` rejects extra keys).
5. Unauthenticated `create` on `/invitations` with a 2KB `inviteId` path variable -> DENIED (`isValidId` max 64 chars + regex).
6. Unauthenticated `create` on `/invitations` with forged `createdAt` timestamp not equal to `request.time` -> DENIED.
7. Unauthenticated `update` on `/invitations/{id}` trying to mutate `familyName`, `maxGuests`, or `invitedEvents` -> DENIED (`affectedKeys().hasOnly(...)`).
8. Unauthenticated `update` on `/invitations/{id}` trying to set `checkedIn: true` -> DENIED.
9. Unauthenticated `delete` on `/invitations/{id}` -> DENIED.
10. Unauthenticated `write` on `/weddingSettings/main` -> DENIED.
11. Unverified-email admin spoof (`email == 'bhaktaprince008@gmail.com'`, `email_verified == false`) -> DENIED (`email_verified == true` required).
12. Privilege escalation write to `/admins/{uid}` by non-admin user -> DENIED.

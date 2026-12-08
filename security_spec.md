# Security Specification — SAHABAT KALUPAN

## 1. Data Invariants
1. **Strict RBAC Source of Truth**: Role authority (`super_admin`, `admin`) NEVER comes from client profile fields or unverified emails. It derives strictly from:
   - Bootstrapped Super Admin verified email (`68caisangma@gmail.com` with `email_verified == true`), OR
   - Authoritative `/admin_roles/{email}` documents writable ONLY by `isSuperAdmin()`.
2. **No Self-Promotion**: A user creating or updating `/users/{userId}` cannot set `role` to `admin` or `super_admin` or alter `category` to `admin`/`super_admin` unless the actor is already `isSuperAdmin()` (for `admin`/`super_admin` roles) or `isAdmin()` (for `committee`/`pemuda`/`member`).
3. **PII Isolation**: Private email, phone, and FCM tokens live exclusively in `/users/{userId}/private/{docId}` and are readable only by the owning user or an Admin. Public `/users/{userId}` only stores `publicContact` when `consentContact == true`.
4. **Financial Non-Deletion**: `financial_transactions` cannot be hard-deleted via client SDK (`allow delete: if false`). Records may only be soft-voided (`status: 'voided'`) by Admins, preserving history and requiring an `audit_logs` record.
5. **Immutable Audit Logs**: `audit_logs` are append-only (`allow create: if isAdmin() ...; allow update, delete: if false;`), with `actorUid == request.auth.uid` and `createdAt == request.time`.
6. **Temporal Integrity**: All `createdAt` and `updatedAt` timestamps on creates and updates must equal `request.time`, and `createdAt` is immutable on update.
7. **Published Content Enforcement on List**: Public `list` queries on `announcements`, `calendar_events`, `historical_periods`, and `notifications` explicitly enforce `resource.data.published == true || isAdmin()` so drafts cannot be scraped.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Self-Admin Promotion (Create)**: Public user sends `POST /users/{uid}` with `{ role: "super_admin", category: "super_admin" }` -> `PERMISSION_DENIED`.
2. **Self-Admin Promotion (Update)**: Normal member updates `/users/{uid}` changing `role` from `"member"` to `"admin"` -> `PERMISSION_DENIED`.
3. **Normal Admin Escalation**: Normal Admin attempts to create/delete `/admin_roles/someone@example.com` or alter `app_settings/community` -> `PERMISSION_DENIED`.
4. **Bootstrapped Super Admin Lockout**: Normal Admin attempts to overwrite `/admin_roles/68caisangma@gmail.com` -> `PERMISSION_DENIED`.
5. **Email Spoofing**: Unverified token (`email_verified: false`) matching admin email attempts write -> `PERMISSION_DENIED`.
6. **Ghost Field Injection (Shadow Update)**: Admin sends `announcement` with extra key `isOfficialOverride: true` -> `PERMISSION_DENIED` (`keys().hasOnly(...)`).
7. **ID Poisoning**: User attempts `setDoc` on `/users/<1500-char-junk>` -> `PERMISSION_DENIED` (`isValidId`).
8. **PII Scraping**: Public or non-owner user attempts `get` or `list` on `/users/{otherUid}/private/info` -> `PERMISSION_DENIED`.
9. **Financial Hard Delete**: Even Super Admin attempts `deleteDoc` on `/financial_transactions/{id}` -> `PERMISSION_DENIED`.
10. **Audit Log Tampering**: Admin attempts `updateDoc` or `deleteDoc` on `/audit_logs/{id}` -> `PERMISSION_DENIED`.
11. **Backdated Timestamp Spoofing**: Admin creates transaction with `createdAt: 2020-01-01` instead of `serverTimestamp()` -> `PERMISSION_DENIED`.
12. **Draft Scraping**: Unauthenticated visitor lists `/announcements` without `published == true` filter -> `PERMISSION_DENIED`.

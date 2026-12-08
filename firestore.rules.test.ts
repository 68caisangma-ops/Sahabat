/**
 * Security Rules Verification Suite (Dirty Dozen Adversarial Payloads)
 * Reference specification for SAHABAT KALUPAN Firestore Rules.
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  operation: 'create' | 'update' | 'delete' | 'get' | 'list';
  path: string;
  expected: 'PERMISSION_DENIED' | 'ALLOWED';
  rationale: string;
}

export const DIRTY_DOZEN_TESTS: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Self-Admin Promotion on Create',
    operation: 'create',
    path: '/users/attacker_uid',
    expected: 'PERMISSION_DENIED',
    rationale: 'Owner create restricts role == "member" and category in ["member", "pemuda"].',
  },
  {
    id: 2,
    name: 'Self-Admin Promotion on Update',
    operation: 'update',
    path: '/users/attacker_uid',
    expected: 'PERMISSION_DENIED',
    rationale: 'Owner update enforces role == existing().role and affectedKeys().hasOnly(profile fields).',
  },
  {
    id: 3,
    name: 'Normal Admin Escalating Privileges',
    operation: 'create',
    path: '/admin_roles/friend@example.com',
    expected: 'PERMISSION_DENIED',
    rationale: 'Only isSuperAdmin() may write to /admin_roles.',
  },
  {
    id: 4,
    name: 'Bootstrapped Super Admin Lockout Attempt',
    operation: 'delete',
    path: '/admin_roles/68caisangma@gmail.com',
    expected: 'PERMISSION_DENIED',
    rationale: 'Bootstrapped Super Admin email is explicitly protected from deletion or modification.',
  },
  {
    id: 5,
    name: 'Unverified Email Spoofing',
    operation: 'create',
    path: '/announcements/fake1',
    expected: 'PERMISSION_DENIED',
    rationale: 'isVerifiedUser() mandates request.auth.token.email_verified == true.',
  },
  {
    id: 6,
    name: 'Ghost Field Shadow Update',
    operation: 'create',
    path: '/announcements/ghost1',
    expected: 'PERMISSION_DENIED',
    rationale: 'isValidAnnouncement enforces keys().hasOnly(...) rejecting unknown fields.',
  },
  {
    id: 7,
    name: 'ID Poisoning (1.5KB junk ID)',
    operation: 'create',
    path: '/users/' + 'a'.repeat(1500),
    expected: 'PERMISSION_DENIED',
    rationale: 'isValidId enforces id.size() <= 128 and strict alphanumeric regex.',
  },
  {
    id: 8,
    name: 'Private PII Scraping',
    operation: 'get',
    path: '/users/other_uid/private/info',
    expected: 'PERMISSION_DENIED',
    rationale: 'Private subcollection restricts reads strictly to isOwner(userId) || isAdmin().',
  },
  {
    id: 9,
    name: 'Financial Record Hard Delete',
    operation: 'delete',
    path: '/financial_transactions/tx_001',
    expected: 'PERMISSION_DENIED',
    rationale: 'allow delete: if false guarantees financial history cannot be erased without audit trail.',
  },
  {
    id: 10,
    name: 'Audit Log Tampering',
    operation: 'update',
    path: '/audit_logs/log_001',
    expected: 'PERMISSION_DENIED',
    rationale: 'audit_logs are strictly append-only (update/delete always false).',
  },
  {
    id: 11,
    name: 'Backdated Timestamp Spoofing',
    operation: 'create',
    path: '/financial_transactions/tx_002',
    expected: 'PERMISSION_DENIED',
    rationale: 'Temporal integrity requires incoming().createdAt == request.time.',
  },
  {
    id: 12,
    name: 'Unpublished Draft Scraping',
    operation: 'list',
    path: '/announcements',
    expected: 'PERMISSION_DENIED',
    rationale: 'allow list requires resource.data.published == true || isAdmin().',
  },
];

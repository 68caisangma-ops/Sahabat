export type Language = 'th' | 'ms' | 'jawi';

export type NavRoute =
  | 'home'
  | 'prayer'
  | 'finance'
  | 'history'
  | 'announcements'
  | 'calendar'
  | 'members'
  | 'admin';

export interface TrilingualText {
  th: string;
  ms: string;
  jawi: string;
}

export type UserRole = 'super_admin' | 'admin' | 'member';
export type MemberCategory = 'super_admin' | 'admin' | 'committee' | 'pemuda' | 'member';

export interface UserPublicProfile {
  id: string;
  uid: string;
  displayName: string;
  photoUrl?: string;
  category: MemberCategory;
  role: UserRole;
  position?: TrilingualText;
  responsibilities?: TrilingualText;
  bio?: TrilingualText;
  consentContact: boolean;
  publicContact?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AdminRoleGrant {
  id: string;
  email: string;
  displayName: string;
  role: 'admin' | 'super_admin';
  grantedByUid: string;
  grantedByEmail?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type AnnouncementCategory =
  | 'general'
  | 'community'
  | 'meetings'
  | 'religious'
  | 'emergency'
  | 'pemuda';

export interface AnnouncementItem {
  id: string;
  title: TrilingualText;
  content: TrilingualText;
  category: AnnouncementCategory;
  imageUrl?: string;
  pinned: boolean;
  published: boolean;
  authorId: string;
  authorName: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type TransactionType = 'income' | 'expense';
export type FinanceCategory =
  | 'donation'
  | 'zakat_infak'
  | 'pemuda_fund'
  | 'event_expense'
  | 'maintenance'
  | 'welfare'
  | 'other';

export interface FinancialTransaction {
  id: string;
  txCode: string;
  date: string;
  type: TransactionType;
  category: FinanceCategory;
  description: TrilingualText;
  amount: number;
  recordedByUid: string;
  recordedByName: string;
  receiptUrl?: string;
  status: 'active' | 'voided';
  voidReason?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type CalendarCategory =
  | 'pemuda_meeting'
  | 'village_meeting'
  | 'religious'
  | 'volunteer'
  | 'community_project'
  | 'special';

export interface CalendarEvent {
  id: string;
  title: TrilingualText;
  description: TrilingualText;
  date: string;
  startTime: string;
  endTime: string;
  location: TrilingualText;
  category: CalendarCategory;
  published: boolean;
  createdByUid: string;
  createdByName: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface HistoricalPeriod {
  id: string;
  order: number;
  slug: string;
  eraLabel: TrilingualText;
  title: TrilingualText;
  approxDate: TrilingualText;
  summary: TrilingualText;
  explanation: TrilingualText;
  historiographyNote: TrilingualText;
  keyEventsTh?: string[];
  keyEventsMs?: string[];
  keyEventsJawi?: string[];
  verifiedFiguresTh?: string[];
  verifiedFiguresMs?: string[];
  verifiedFiguresJawi?: string[];
  sources: string[];
  imageUrl?: string;
  published: boolean;
  updatedByUid: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type NotificationType =
  | 'announcement'
  | 'emergency'
  | 'event'
  | 'event_reminder'
  | 'finance'
  | 'system';

export interface NotificationItem {
  id: string;
  title: TrilingualText;
  body: TrilingualText;
  type: NotificationType;
  targetRoute: Exclude<NavRoute, 'admin'>;
  relatedId?: string;
  published: boolean;
  createdByUid: string;
  createdAt?: unknown;
}

export type AuditAction =
  | 'create'
  | 'update'
  | 'delete'
  | 'void'
  | 'pin'
  | 'grant_admin'
  | 'revoke_admin'
  | 'update_settings';

export interface AuditLog {
  id: string;
  actorUid: string;
  actorName: string;
  actorEmail: string;
  action: AuditAction;
  collectionName: string;
  recordId: string;
  recordSummary: string;
  previousValue?: string;
  newValue?: string;
  createdAt?: unknown;
}

export interface AppSettings {
  villageName: string;
  locationLabel: TrilingualText;
  latitude: number;
  longitude: number;
  prayerMethod: number;
  timezone: string;
  fcmEnabled: boolean;
  updatedByUid?: string;
  updatedAt?: unknown;
}

export interface PrayerTimesData {
  timings: {
    Fajr: string;
    Sunrise: string;
    Dhuhr: string;
    Asr: string;
    Maghrib: string;
    Isha: string;
  };
  hijriDate: string;
  hijriMonthAr: string;
  hijriWeekdayAr: string;
  gregorianDate: string;
  timezone: string;
  methodName: string;
}

/**
 * Validation constants synchronized with firebase-blueprint.json
 */
export const SCHEMA_LIMITS = {
  idRegex: /^[a-zA-Z0-9_-]+$/,
  emailRegex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  dateRegex: /^\d{4}-\d{2}-\d{2}$/,
  timeRegex: /^\d{2}:\d{2}$/,
  slugRegex: /^[a-z0-9_-]+$/,
  maxDisplayName: 120,
  maxTitle: 300,
  maxContent: 5000,
  maxDescription: 1000,
  maxUrl: 2000,
  maxVoidReason: 300,
  maxAuditSummary: 300,
  maxAuditPayload: 2000,
} as const;

export const OFFICIAL_LOGO_URL = '/assets/aistudio/FB_IMG_1796723899180_24a9e8de.jpg';
export const BOOTSTRAPPED_SUPER_ADMIN_EMAIL = '68caisangma@gmail.com';

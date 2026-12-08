import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { User, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { getMessaging, getToken, isSupported, onMessage } from 'firebase/messaging';
import {
  AnnouncementItem,
  AppSettings,
  BOOTSTRAPPED_SUPER_ADMIN_EMAIL,
  CalendarEvent,
  FinancialTransaction,
  HistoricalPeriod,
  Language,
  NavRoute,
  NotificationItem,
  UserPublicProfile,
  UserRole,
} from '../types';
import { DEFAULT_APP_SETTINGS, VERIFIED_PATANI_HISTORY } from '../data/pataniHistorySeed';
import { TRANSLATIONS, UIStrings } from '../i18n/translations';
import { OperationType, auth, db, googleProvider, handleFirestoreError, testConnection } from '../lib/firebase';

const LANG_STORAGE_KEY = 'sk_language_pref';
const READ_NOTIF_STORAGE_KEY = 'sk_read_notifications';

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: UIStrings;
  isRtl: boolean;
  route: NavRoute;
  setRoute: (route: NavRoute) => void;
  user: User | null;
  authReady: boolean;
  role: UserRole | 'public';
  isAdmin: boolean;
  isSuperAdmin: boolean;
  loginModalOpen: boolean;
  setLoginModalOpen: (open: boolean) => void;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  authError: string | null;
  settings: AppSettings;
  announcements: AnnouncementItem[];
  transactions: FinancialTransaction[];
  events: CalendarEvent[];
  historyPeriods: HistoricalPeriod[];
  isHistoryFromDb: boolean;
  members: UserPublicProfile[];
  notifications: NotificationItem[];
  readNotificationIds: string[];
  unreadCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  pushStatus: 'default' | 'granted' | 'denied' | 'unsupported';
  enablePushNotifications: () => Promise<void>;
  dataLoading: boolean;
  firebaseConnected: boolean;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY) as Language | null;
      if (saved === 'th' || saved === 'ms' || saved === 'jawi') return saved;
    } catch {
      // ignore storage failure
    }
    return 'th';
  });

  const [route, setRoute] = useState<NavRoute>('home');
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [role, setRole] = useState<UserRole | 'public'>('public');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [settings, setSettings] = useState<AppSettings>(DEFAULT_APP_SETTINGS);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [transactions, setTransactions] = useState<FinancialTransaction[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [dbHistoryPeriods, setDbHistoryPeriods] = useState<HistoricalPeriod[]>([]);
  const [members, setMembers] = useState<UserPublicProfile[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [firebaseConnected, setFirebaseConnected] = useState(true);

  const [readNotificationIds, setReadNotificationIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(READ_NOTIF_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [pushStatus, setPushStatus] = useState<'default' | 'granted' | 'denied' | 'unsupported'>(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
    return Notification.permission as 'default' | 'granted' | 'denied';
  });

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, []);

  // Apply RTL/LTR and lang attribute to <html>
  useEffect(() => {
    document.documentElement.lang = language === 'jawi' ? 'ms-Arab' : language;
    document.documentElement.dir = language === 'jawi' ? 'rtl' : 'ltr';
  }, [language]);

  // Initial Firestore connectivity validation
  useEffect(() => {
    testConnection().then((ok) => setFirebaseConnected(ok));
  }, []);

  // Auth readiness gate and secure RBAC role lookup
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser || !firebaseUser.email || !firebaseUser.emailVerified) {
        setRole('public');
        setAuthReady(true);
        return;
      }

      const normalizedEmail = firebaseUser.email.toLowerCase();
      let resolvedRole: UserRole = 'member';

      if (normalizedEmail === BOOTSTRAPPED_SUPER_ADMIN_EMAIL) {
        resolvedRole = 'super_admin';
      } else {
        try {
          const roleSnap = await getDoc(doc(db, 'admin_roles', normalizedEmail));
          if (roleSnap.exists()) {
            const data = roleSnap.data();
            if (data.role === 'super_admin' || data.role === 'admin') {
              resolvedRole = data.role;
            }
          }
        } catch {
          resolvedRole = 'member';
        }
      }

      setRole(resolvedRole);
      setAuthReady(true);

      // Ensure member directory profile & isolated private PII exist safely
      try {
        const userRef = doc(db, 'users', firebaseUser.uid);
        const userSnap = await getDoc(userRef);
        const safeCategory =
          resolvedRole === 'super_admin'
            ? 'super_admin'
            : resolvedRole === 'admin'
              ? 'admin'
              : 'member';

        if (!userSnap.exists()) {
          await setDoc(userRef, {
            uid: firebaseUser.uid,
            displayName: (firebaseUser.displayName || normalizedEmail.split('@')[0]).slice(0, 120),
            photoUrl: firebaseUser.photoURL || '',
            category: safeCategory,
            role: resolvedRole,
            consentContact: false,
            publicContact: '',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }

        await setDoc(
          doc(db, 'users', firebaseUser.uid, 'private', 'info'),
          {
            uid: firebaseUser.uid,
            email: normalizedEmail,
            updatedAt: serverTimestamp(),
          },
          { merge: true },
        );
      } catch (err) {
        // Non-blocking profile sync notice
        console.warn('Profile sync notice:', err);
      }
    });

    return unsub;
  }, []);

  const isSuperAdmin = role === 'super_admin';
  const isAdmin = role === 'admin' || role === 'super_admin';

  // Real-time Firestore synchronization for community data (bounded with limits)
  useEffect(() => {
    if (!authReady) return;
    setDataLoading(true);

    const unsubs: (() => void)[] = [];

    // 1. App Settings
    unsubs.push(
      onSnapshot(
        doc(db, 'app_settings', 'community'),
        (snap) => {
          if (snap.exists()) {
            setSettings(snap.data() as AppSettings);
          }
        },
        (error) => {
          // Fallback silently to default settings if not initialized yet
          console.warn('Settings read notice:', error.message);
        },
      ),
    );

    // 2. Announcements (Public reads published == true; Admins read all)
    const annQuery = isAdmin
      ? query(collection(db, 'announcements'), orderBy('createdAt', 'desc'), limit(60))
      : query(collection(db, 'announcements'), where('published', '==', true), limit(60));

    unsubs.push(
      onSnapshot(
        annQuery,
        (snap) => {
          const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as AnnouncementItem);
          items.sort((a, b) => {
            if (Number(b.pinned) !== Number(a.pinned)) return Number(b.pinned) - Number(a.pinned);
            const at = (a.createdAt as { toMillis?: () => number } | undefined)?.toMillis?.() || 0;
            const bt = (b.createdAt as { toMillis?: () => number } | undefined)?.toMillis?.() || 0;
            return bt - at;
          });
          setAnnouncements(items);
          setDataLoading(false);
        },
        (error) => {
          setDataLoading(false);
          handleFirestoreError(error, OperationType.LIST, 'announcements');
        },
      ),
    );

    // 3. Financial Transactions
    const txQuery = query(
      collection(db, 'financial_transactions'),
      where('status', 'in', ['active', 'voided']),
      limit(200),
    );
    unsubs.push(
      onSnapshot(
        txQuery,
        (snap) => {
          const list = snap.docs.map(
            (d) => ({ id: d.id, ...d.data() }) as FinancialTransaction,
          );
          list.sort((a, b) => b.date.localeCompare(a.date));
          setTransactions(list);
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'financial_transactions');
        },
      ),
    );

    // 4. Calendar Events
    const calQuery = isAdmin
      ? query(collection(db, 'calendar_events'), orderBy('date', 'asc'), limit(120))
      : query(collection(db, 'calendar_events'), where('published', '==', true), limit(120));
    unsubs.push(
      onSnapshot(
        calQuery,
        (snap) => {
          const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as CalendarEvent);
          list.sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));
          setEvents(list);
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'calendar_events');
        },
      ),
    );

    // 5. Historical Periods
    const histQuery = isAdmin
      ? query(collection(db, 'historical_periods'), orderBy('order', 'asc'), limit(30))
      : query(collection(db, 'historical_periods'), where('published', '==', true), limit(30));
    unsubs.push(
      onSnapshot(
        histQuery,
        (snap) => {
          const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as HistoricalPeriod);
          list.sort((a, b) => a.order - b.order);
          setDbHistoryPeriods(list);
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'historical_periods');
        },
      ),
    );

    // 6. Community Members Directory (public fields only)
    const usersQuery = query(
      collection(db, 'users'),
      where('role', 'in', ['super_admin', 'admin', 'member']),
      limit(150),
    );
    unsubs.push(
      onSnapshot(
        usersQuery,
        (snap) => {
          setMembers(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as UserPublicProfile));
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'users');
        },
      ),
    );

    // 7. Community Notifications
    const notifQuery = isAdmin
      ? query(collection(db, 'notifications'), orderBy('createdAt', 'desc'), limit(40))
      : query(collection(db, 'notifications'), where('published', '==', true), limit(40));
    unsubs.push(
      onSnapshot(
        notifQuery,
        (snap) => {
          const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as NotificationItem);
          list.sort((a, b) => {
            const at = (a.createdAt as { toMillis?: () => number } | undefined)?.toMillis?.() || 0;
            const bt = (b.createdAt as { toMillis?: () => number } | undefined)?.toMillis?.() || 0;
            return bt - at;
          });
          setNotifications(list);
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'notifications');
        },
      ),
    );

    return () => {
      unsubs.forEach((u) => u());
    };
  }, [authReady, isAdmin]);

  // Foreground FCM Listener when supported
  useEffect(() => {
    let cancelled = false;
    isSupported()
      .then((supported) => {
        if (!supported || cancelled) return;
        const messaging = getMessaging();
        onMessage(messaging, (payload) => {
          if (Notification.permission === 'granted' && payload.notification?.title) {
            new Notification(payload.notification.title, {
              body: payload.notification.body || '',
              icon: '/assets/aistudio/FB_IMG_1796723899180_24a9e8de.jpg',
            });
          }
        });
      })
      .catch(() => {
        // Messaging unsupported in current sandbox/browser
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      setLoginModalOpen(false);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in failed');
    }
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
    if (route === 'admin') {
      setRoute('home');
    }
  }, [route]);

  const markNotificationRead = useCallback((id: string) => {
    setReadNotificationIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        localStorage.setItem(READ_NOTIF_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    const allIds = notifications.map((n) => n.id);
    setReadNotificationIds(allIds);
    try {
      localStorage.setItem(READ_NOTIF_STORAGE_KEY, JSON.stringify(allIds));
    } catch {
      // ignore
    }
  }, [notifications]);

  const enablePushNotifications = useCallback(async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setPushStatus('unsupported');
      return;
    }

    const permission = await Notification.requestPermission();
    setPushStatus(permission as 'default' | 'granted' | 'denied');
    if (permission !== 'granted') return;

    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
        const supported = await isSupported();
        if (supported && user) {
          const messaging = getMessaging();
          // Register token if VAPID key is configured in env; otherwise browser Notification permission stays active
          const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY as string | undefined;
          let fcmToken = '';
          if (vapidKey) {
            fcmToken = await getToken(messaging, { vapidKey, serviceWorkerRegistration: reg });
          }
          await setDoc(
            doc(db, 'users', user.uid, 'private', 'info'),
            {
              uid: user.uid,
              email: (user.email || '').toLowerCase(),
              fcmToken: fcmToken || '',
              pushEnabled: true,
              updatedAt: serverTimestamp(),
            },
            { merge: true },
          );
        }
      }
    } catch (err) {
      console.warn('FCM registration notice:', err);
    }
  }, [user]);

  const historyPeriods = useMemo<HistoricalPeriod[]>(() => {
    if (dbHistoryPeriods.length > 0) return dbHistoryPeriods;
    return VERIFIED_PATANI_HISTORY.map((p) => ({
      ...p,
      updatedByUid: 'reference',
    }));
  }, [dbHistoryPeriods]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.published && !readNotificationIds.includes(n.id)).length,
    [notifications, readNotificationIds],
  );

  const value: AppContextValue = {
    language,
    setLanguage,
    t: TRANSLATIONS[language],
    isRtl: language === 'jawi',
    route,
    setRoute,
    user,
    authReady,
    role,
    isAdmin,
    isSuperAdmin,
    loginModalOpen,
    setLoginModalOpen,
    signInWithGoogle,
    logout,
    authError,
    settings,
    announcements,
    transactions,
    events,
    historyPeriods,
    isHistoryFromDb: dbHistoryPeriods.length > 0,
    members,
    notifications,
    readNotificationIds,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    pushStatus,
    enablePushNotifications,
    dataLoading,
    firebaseConnected,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

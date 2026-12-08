import React, { useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  Ban,
  BookOpen,
  CalendarDays,
  Edit3,
  History,
  Megaphone,
  Pin,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Upload,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react';
import {
  AdminRoleGrant,
  AnnouncementCategory,
  AnnouncementItem,
  AuditLog,
  BOOTSTRAPPED_SUPER_ADMIN_EMAIL,
  CalendarCategory,
  CalendarEvent,
  FinanceCategory,
  FinancialTransaction,
  HistoricalPeriod,
  MemberCategory,
  SCHEMA_LIMITS,
  TransactionType,
  TrilingualText,
  UserPublicProfile,
} from '../../types';
import { useApp } from '../../contexts/AppContext';
import { VERIFIED_PATANI_HISTORY } from '../../data/pataniHistorySeed';
import { pickTrilingual } from '../../i18n/translations';
import {
  OperationType,
  db,
  handleFirestoreError,
  recordAuditLog,
  uploadCommunityImage,
} from '../../lib/firebase';
import { PRAYER_METHODS } from '../../lib/prayerApi';
import { ConfirmDialog } from './ConfirmDialog';
import { TrilingualInputs } from './TrilingualInputs';

type AdminTab =
  | 'overview'
  | 'announcements'
  | 'finance'
  | 'calendar'
  | 'history'
  | 'members'
  | 'audit'
  | 'superAdmin';

const emptyTri = (): TrilingualText => ({ th: '', ms: '', jawi: '' });

export function AdminDashboard() {
  const {
    t,
    language,
    user,
    isAdmin,
    isSuperAdmin,
    announcements,
    transactions,
    events,
    historyPeriods,
    members,
    settings,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [adminRoles, setAdminRoles] = useState<AdminRoleGrant[]>([]);

  // Confirmation Modal State
  const [confirmState, setConfirmState] = useState<{
    open: boolean;
    title: string;
    message: string;
    requireReason?: boolean;
    confirmLabel: string;
    onConfirm: (reason?: string) => Promise<void>;
  } | null>(null);

  useEffect(() => {
    if (!isAdmin) return;
    const unsubLogs = onSnapshot(
      query(collection(db, 'audit_logs'), orderBy('createdAt', 'desc'), limit(100)),
      (snap) => {
        setAuditLogs(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as AuditLog));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'audit_logs'),
    );

    const unsubRoles = onSnapshot(
      query(collection(db, 'admin_roles'), limit(50)),
      (snap) => {
        setAdminRoles(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as AdminRoleGrant));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'admin_roles'),
    );

    return () => {
      unsubLogs();
      unsubRoles();
    };
  }, [isAdmin]);

  // ---------------------------------------------------------------------------
  // 1. Announcements State
  // ---------------------------------------------------------------------------
  const [editingAnnId, setEditingAnnId] = useState<string | null>(null);
  const [annTitle, setAnnTitle] = useState<TrilingualText>(emptyTri);
  const [annContent, setAnnContent] = useState<TrilingualText>(emptyTri);
  const [annCategory, setAnnCategory] = useState<AnnouncementCategory>('general');
  const [annImageUrl, setAnnImageUrl] = useState('');
  const [annPinned, setAnnPinned] = useState(false);
  const [annPublished, setAnnPublished] = useState(true);
  const [annNotify, setAnnNotify] = useState(true);
  const [annSaving, setAnnSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const resetAnnForm = () => {
    setEditingAnnId(null);
    setAnnTitle(emptyTri());
    setAnnContent(emptyTri());
    setAnnCategory('general');
    setAnnImageUrl('');
    setAnnPinned(false);
    setAnnPublished(true);
    setAnnNotify(true);
  };

  const handleEditAnnouncement = (item: AnnouncementItem) => {
    setEditingAnnId(item.id);
    setAnnTitle(item.title);
    setAnnContent(item.content);
    setAnnCategory(item.category);
    setAnnImageUrl(item.imageUrl || '');
    setAnnPinned(item.pinned);
    setAnnPublished(item.published);
    setAnnNotify(false);
  };

  const handleSaveAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setAnnSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const payload = {
        title: {
          th: annTitle.th.trim().slice(0, SCHEMA_LIMITS.maxTitle),
          ms: annTitle.ms.trim().slice(0, SCHEMA_LIMITS.maxTitle),
          jawi: annTitle.jawi.trim().slice(0, SCHEMA_LIMITS.maxTitle),
        },
        content: {
          th: annContent.th.trim().slice(0, SCHEMA_LIMITS.maxContent),
          ms: annContent.ms.trim().slice(0, SCHEMA_LIMITS.maxContent),
          jawi: annContent.jawi.trim().slice(0, SCHEMA_LIMITS.maxContent),
        },
        category: annCategory,
        imageUrl: annImageUrl.trim().slice(0, SCHEMA_LIMITS.maxUrl),
        pinned: annPinned,
        published: annPublished,
        authorName: (user.displayName || user.email || 'Admin').slice(0, SCHEMA_LIMITS.maxDisplayName),
        updatedAt: serverTimestamp(),
      };

      if (editingAnnId) {
        await updateDoc(doc(db, 'announcements', editingAnnId), payload);
        await recordAuditLog({
          action: 'update',
          collectionName: 'announcements',
          recordId: editingAnnId,
          recordSummary: payload.title.ms || payload.title.th,
          newValue: JSON.stringify({ category: annCategory, pinned: annPinned, published: annPublished }),
        });
      } else {
        const refDoc = await addDoc(collection(db, 'announcements'), {
          ...payload,
          authorId: user.uid,
          createdAt: serverTimestamp(),
        });
        await recordAuditLog({
          action: 'create',
          collectionName: 'announcements',
          recordId: refDoc.id,
          recordSummary: payload.title.ms || payload.title.th,
        });

        if (annNotify && annPublished) {
          await addDoc(collection(db, 'notifications'), {
            title: {
              th: payload.title.th.slice(0, 240),
              ms: payload.title.ms.slice(0, 240),
              jawi: payload.title.jawi.slice(0, 240),
            },
            body: {
              th: payload.content.th.slice(0, 900),
              ms: payload.content.ms.slice(0, 900),
              jawi: payload.content.jawi.slice(0, 900),
            },
            type: annCategory === 'emergency' ? 'emergency' : 'announcement',
            targetRoute: 'announcements',
            relatedId: refDoc.id,
            published: true,
            createdByUid: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      }
      resetAnnForm();
      setStatusMsg('Announcement saved.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setAnnSaving(false);
    }
  };

  // ---------------------------------------------------------------------------
  // 2. Finance State
  // ---------------------------------------------------------------------------
  const [editingTxId, setEditingTxId] = useState<string | null>(null);
  const [txDate, setTxDate] = useState(() =>
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok' }).format(new Date()),
  );
  const [txType, setTxType] = useState<TransactionType>('income');
  const [txCategory, setTxCategory] = useState<FinanceCategory>('donation');
  const [txAmount, setTxAmount] = useState('');
  const [txDesc, setTxDesc] = useState<TrilingualText>(emptyTri);
  const [txReceiptUrl, setTxReceiptUrl] = useState('');
  const [txSaving, setTxSaving] = useState(false);

  const resetTxForm = () => {
    setEditingTxId(null);
    setTxType('income');
    setTxCategory('donation');
    setTxAmount('');
    setTxDesc(emptyTri());
    setTxReceiptUrl('');
  };

  const handleEditTx = (tx: FinancialTransaction) => {
    setEditingTxId(tx.id);
    setTxDate(tx.date);
    setTxType(tx.type);
    setTxCategory(tx.category);
    setTxAmount(String(tx.amount));
    setTxDesc(tx.description);
    setTxReceiptUrl(tx.receiptUrl || '');
  };

  const handleSaveTx = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const numericAmount = Number(txAmount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setErrorMsg('Amount must be greater than 0 THB.');
      return;
    }

    setTxSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const descClean = {
        th: txDesc.th.trim().slice(0, SCHEMA_LIMITS.maxDescription),
        ms: txDesc.ms.trim().slice(0, SCHEMA_LIMITS.maxDescription),
        jawi: txDesc.jawi.trim().slice(0, SCHEMA_LIMITS.maxDescription),
      };
      if (editingTxId) {
        const old = transactions.find((x) => x.id === editingTxId);
        await updateDoc(doc(db, 'financial_transactions', editingTxId), {
          date: txDate,
          type: txType,
          category: txCategory,
          description: descClean,
          amount: numericAmount,
          receiptUrl: txReceiptUrl.trim().slice(0, SCHEMA_LIMITS.maxUrl),
          updatedAt: serverTimestamp(),
        });
        await recordAuditLog({
          action: 'update',
          collectionName: 'financial_transactions',
          recordId: editingTxId,
          recordSummary: `${old?.txCode || editingTxId} (${numericAmount} THB)`,
          previousValue: old ? `${old.type} ${old.amount} THB` : '',
          newValue: `${txType} ${numericAmount} THB`,
        });
      } else {
        const txCode = `SK-${txDate.replace(/-/g, '')}-${String(Date.now()).slice(-4)}`;
        const refDoc = await addDoc(collection(db, 'financial_transactions'), {
          txCode,
          date: txDate,
          type: txType,
          category: txCategory,
          description: descClean,
          amount: numericAmount,
          recordedByUid: user.uid,
          recordedByName: (user.displayName || user.email || 'Admin').slice(0, SCHEMA_LIMITS.maxDisplayName),
          receiptUrl: txReceiptUrl.trim().slice(0, SCHEMA_LIMITS.maxUrl),
          status: 'active',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        await recordAuditLog({
          action: 'create',
          collectionName: 'financial_transactions',
          recordId: refDoc.id,
          recordSummary: `${txCode} · ${txType} ${numericAmount} THB`,
          newValue: `${txType} ${numericAmount} THB (${txCategory})`,
        });
      }
      resetTxForm();
      setStatusMsg('Financial transaction recorded.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setTxSaving(false);
    }
  };

  // ---------------------------------------------------------------------------
  // 3. Calendar State
  // ---------------------------------------------------------------------------
  const [editingEvId, setEditingEvId] = useState<string | null>(null);
  const [evTitle, setEvTitle] = useState<TrilingualText>(emptyTri);
  const [evDesc, setEvDesc] = useState<TrilingualText>(emptyTri);
  const [evLocation, setEvLocation] = useState<TrilingualText>(emptyTri);
  const [evDate, setEvDate] = useState(() =>
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok' }).format(new Date()),
  );
  const [evStart, setEvStart] = useState('09:00');
  const [evEnd, setEvEnd] = useState('11:00');
  const [evCat, setEvCat] = useState<CalendarCategory>('pemuda_meeting');
  const [evPublished, setEvPublished] = useState(true);
  const [evNotify, setEvNotify] = useState(true);
  const [evSaving, setEvSaving] = useState(false);

  const resetEvForm = () => {
    setEditingEvId(null);
    setEvTitle(emptyTri());
    setEvDesc(emptyTri());
    setEvLocation(emptyTri());
    setEvStart('09:00');
    setEvEnd('11:00');
    setEvCat('pemuda_meeting');
    setEvPublished(true);
    setEvNotify(true);
  };

  const handleEditEvent = (ev: CalendarEvent) => {
    setEditingEvId(ev.id);
    setEvTitle(ev.title);
    setEvDesc(ev.description);
    setEvLocation(ev.location);
    setEvDate(ev.date);
    setEvStart(ev.startTime);
    setEvEnd(ev.endTime);
    setEvCat(ev.category);
    setEvPublished(ev.published);
    setEvNotify(false);
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setEvSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const payload = {
        title: {
          th: evTitle.th.trim().slice(0, SCHEMA_LIMITS.maxTitle),
          ms: evTitle.ms.trim().slice(0, SCHEMA_LIMITS.maxTitle),
          jawi: evTitle.jawi.trim().slice(0, SCHEMA_LIMITS.maxTitle),
        },
        description: {
          th: evDesc.th.trim().slice(0, 3000),
          ms: evDesc.ms.trim().slice(0, 3000),
          jawi: evDesc.jawi.trim().slice(0, 3000),
        },
        location: {
          th: evLocation.th.trim().slice(0, 300),
          ms: evLocation.ms.trim().slice(0, 300),
          jawi: evLocation.jawi.trim().slice(0, 300),
        },
        date: evDate,
        startTime: evStart,
        endTime: evEnd,
        category: evCat,
        published: evPublished,
        updatedAt: serverTimestamp(),
      };

      if (editingEvId) {
        await updateDoc(doc(db, 'calendar_events', editingEvId), payload);
        await recordAuditLog({
          action: 'update',
          collectionName: 'calendar_events',
          recordId: editingEvId,
          recordSummary: `${evDate} · ${payload.title.ms || payload.title.th}`,
        });
        if (evNotify && evPublished) {
          await addDoc(collection(db, 'notifications'), {
            title: {
              th: `อัปเดตกำหนดการ: ${payload.title.th}`.slice(0, 240),
              ms: `Kemas Kini Acara: ${payload.title.ms}`.slice(0, 240),
              jawi: `کمس کيني اچارا: ${payload.title.jawi}`.slice(0, 240),
            },
            body: {
              th: `${evDate} ${evStart}–${evEnd} · ${payload.location.th}`.slice(0, 900),
              ms: `${evDate} ${evStart}–${evEnd} · ${payload.location.ms}`.slice(0, 900),
              jawi: `${evDate} ${evStart}–${evEnd} · ${payload.location.jawi}`.slice(0, 900),
            },
            type: 'event',
            targetRoute: 'calendar',
            relatedId: editingEvId,
            published: true,
            createdByUid: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } else {
        const refDoc = await addDoc(collection(db, 'calendar_events'), {
          ...payload,
          createdByUid: user.uid,
          createdByName: (user.displayName || user.email || 'Admin').slice(0, SCHEMA_LIMITS.maxDisplayName),
          createdAt: serverTimestamp(),
        });
        await recordAuditLog({
          action: 'create',
          collectionName: 'calendar_events',
          recordId: refDoc.id,
          recordSummary: `${evDate} · ${payload.title.ms || payload.title.th}`,
        });
        if (evNotify && evPublished) {
          await addDoc(collection(db, 'notifications'), {
            title: {
              th: `กิจกรรมใหม่: ${payload.title.th}`.slice(0, 240),
              ms: `Acara Baharu: ${payload.title.ms}`.slice(0, 240),
              jawi: `اچارا بهارو: ${payload.title.jawi}`.slice(0, 240),
            },
            body: {
              th: `${evDate} ${evStart}–${evEnd} · ${payload.location.th}`.slice(0, 900),
              ms: `${evDate} ${evStart}–${evEnd} · ${payload.location.ms}`.slice(0, 900),
              jawi: `${evDate} ${evStart}–${evEnd} · ${payload.location.jawi}`.slice(0, 900),
            },
            type: 'event',
            targetRoute: 'calendar',
            relatedId: refDoc.id,
            published: true,
            createdByUid: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      }

      resetEvForm();
      setStatusMsg('Calendar event saved.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setEvSaving(false);
    }
  };

  // ---------------------------------------------------------------------------
  // 4. Patani History Management
  // ---------------------------------------------------------------------------
  const [editingPeriod, setEditingPeriod] = useState<HistoricalPeriod | null>(null);
  const [histSaving, setHistSaving] = useState(false);

  const handleSeedHistory = async () => {
    if (!user) return;
    setHistSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      for (const p of VERIFIED_PATANI_HISTORY) {
        await setDoc(doc(db, 'historical_periods', p.id), {
          ...p,
          updatedByUid: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await recordAuditLog({
        action: 'create',
        collectionName: 'historical_periods',
        recordId: 'seed_6_periods',
        recordSummary: 'Initialized 6 verified Patani historical periods',
      });
      setStatusMsg(t.admin.seedHistorySuccess);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Seed failed');
    } finally {
      setHistSaving(false);
    }
  };

  const handleSavePeriod = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !editingPeriod) return;
    setHistSaving(true);
    setErrorMsg(null);
    try {
      await setDoc(doc(db, 'historical_periods', editingPeriod.id), {
        order: editingPeriod.order,
        slug: editingPeriod.slug,
        eraLabel: editingPeriod.eraLabel,
        title: editingPeriod.title,
        approxDate: editingPeriod.approxDate,
        summary: editingPeriod.summary,
        explanation: editingPeriod.explanation,
        historiographyNote: editingPeriod.historiographyNote,
        keyEventsTh: editingPeriod.keyEventsTh || [],
        keyEventsMs: editingPeriod.keyEventsMs || [],
        keyEventsJawi: editingPeriod.keyEventsJawi || [],
        verifiedFiguresTh: editingPeriod.verifiedFiguresTh || [],
        verifiedFiguresMs: editingPeriod.verifiedFiguresMs || [],
        verifiedFiguresJawi: editingPeriod.verifiedFiguresJawi || [],
        sources: editingPeriod.sources || [],
        imageUrl: editingPeriod.imageUrl || '',
        published: editingPeriod.published,
        updatedByUid: user.uid,
        createdAt: editingPeriod.createdAt || serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await recordAuditLog({
        action: 'update',
        collectionName: 'historical_periods',
        recordId: editingPeriod.id,
        recordSummary: editingPeriod.title.ms || editingPeriod.slug,
      });
      setEditingPeriod(null);
      setStatusMsg('Historical period updated.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setHistSaving(false);
    }
  };

  // ---------------------------------------------------------------------------
  // 5. Member Management
  // ---------------------------------------------------------------------------
  const [editingMember, setEditingMember] = useState<UserPublicProfile | null>(null);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberCat, setNewMemberCat] = useState<MemberCategory>('pemuda');
  const [memberPos, setMemberPos] = useState<TrilingualText>(emptyTri);
  const [memberResp, setMemberResp] = useState<TrilingualText>(emptyTri);
  const [memberConsent, setMemberConsent] = useState(false);
  const [memberContact, setMemberContact] = useState('');

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setErrorMsg(null);
    try {
      if (editingMember) {
        await updateDoc(doc(db, 'users', editingMember.uid), {
          displayName: newMemberName.trim().slice(0, SCHEMA_LIMITS.maxDisplayName),
          category: newMemberCat,
          position: memberPos,
          responsibilities: memberResp,
          consentContact: memberConsent,
          publicContact: memberConsent ? memberContact.trim().slice(0, 160) : '',
          updatedAt: serverTimestamp(),
        });
        await recordAuditLog({
          action: 'update',
          collectionName: 'users',
          recordId: editingMember.uid,
          recordSummary: `Updated member ${newMemberName}`,
        });
      } else {
        const uid = `dir_${Date.now()}`;
        await setDoc(doc(db, 'users', uid), {
          uid,
          displayName: newMemberName.trim().slice(0, SCHEMA_LIMITS.maxDisplayName),
          photoUrl: '',
          category: newMemberCat === 'super_admin' || newMemberCat === 'admin' ? 'committee' : newMemberCat,
          role: 'member',
          position: memberPos,
          responsibilities: memberResp,
          bio: emptyTri(),
          consentContact: memberConsent,
          publicContact: memberConsent ? memberContact.trim().slice(0, 160) : '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        await recordAuditLog({
          action: 'create',
          collectionName: 'users',
          recordId: uid,
          recordSummary: `Added directory member ${newMemberName}`,
        });
      }
      setEditingMember(null);
      setNewMemberName('');
      setMemberPos(emptyTri());
      setMemberResp(emptyTri());
      setMemberConsent(false);
      setMemberContact('');
      setStatusMsg('Member directory updated.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Member update failed');
    }
  };

  // ---------------------------------------------------------------------------
  // 6. Super Admin Controls (Admin Grants + Village Settings)
  // ---------------------------------------------------------------------------
  const [grantEmail, setGrantEmail] = useState('');
  const [grantName, setGrantName] = useState('');
  const [cfgVillage, setCfgVillage] = useState(settings.villageName);
  const [cfgLocation, setCfgLocation] = useState<TrilingualText>(settings.locationLabel);
  const [cfgLat, setCfgLat] = useState(String(settings.latitude));
  const [cfgLng, setCfgLng] = useState(String(settings.longitude));
  const [cfgMethod, setCfgMethod] = useState(String(settings.prayerMethod));
  const [cfgFcm, setCfgFcm] = useState(settings.fcmEnabled);

  useEffect(() => {
    setCfgVillage(settings.villageName);
    setCfgLocation(settings.locationLabel);
    setCfgLat(String(settings.latitude));
    setCfgLng(String(settings.longitude));
    setCfgMethod(String(settings.prayerMethod));
    setCfgFcm(settings.fcmEnabled);
  }, [settings]);

  const handleGrantAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isSuperAdmin) return;
    const normalized = grantEmail.trim().toLowerCase();
    if (!SCHEMA_LIMITS.emailRegex.test(normalized)) {
      setErrorMsg('Please enter a valid Google email address.');
      return;
    }
    if (normalized === BOOTSTRAPPED_SUPER_ADMIN_EMAIL) {
      setErrorMsg('Bootstrapped Super Admin already holds permanent Super Admin status.');
      return;
    }
    try {
      await setDoc(doc(db, 'admin_roles', normalized), {
        email: normalized,
        displayName: grantName.trim().slice(0, SCHEMA_LIMITS.maxDisplayName) || normalized.split('@')[0],
        role: 'admin',
        grantedByUid: user.uid,
        grantedByEmail: (user.email || '').toLowerCase(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await recordAuditLog({
        action: 'grant_admin',
        collectionName: 'admin_roles',
        recordId: normalized,
        recordSummary: `Granted Admin privilege to ${normalized}`,
      });
      setGrantEmail('');
      setGrantName('');
      setStatusMsg(`Admin privilege granted to ${normalized}.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to grant admin');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isSuperAdmin) return;
    try {
      await setDoc(doc(db, 'app_settings', 'community'), {
        villageName: cfgVillage.trim().slice(0, 120),
        locationLabel: cfgLocation,
        latitude: Number(cfgLat) || 6.8695,
        longitude: Number(cfgLng) || 101.2501,
        prayerMethod: Number(cfgMethod) || 17,
        timezone: 'Asia/Bangkok',
        fcmEnabled: cfgFcm,
        updatedByUid: user.uid,
        updatedAt: serverTimestamp(),
      });
      await recordAuditLog({
        action: 'update_settings',
        collectionName: 'app_settings',
        recordId: 'community',
        recordSummary: `Updated village prayer settings (${cfgLat}, ${cfgLng}, method ${cfgMethod})`,
      });
      setStatusMsg('Village and prayer time settings updated.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Settings update failed');
    }
  };

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    folder: 'announcements' | 'receipts',
    setter: (url: string) => void,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingField(folder);
    setErrorMsg(null);
    try {
      const url = await uploadCommunityImage(file, folder);
      setter(url);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? `${err.message} (You can also paste a direct image URL or use a built-in community image.)`
          : 'Upload failed',
      );
    } finally {
      setUploadingField(null);
    }
  };

  if (!isAdmin) {
    return (
      <div className="sk-card rounded-2xl p-10 text-center">
        <ShieldAlert className="w-10 h-10 text-rose-700 mx-auto mb-3" />
        <h2 className="text-lg font-bold text-[#0A192F]">{t.auth.accessDenied}</h2>
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: t.admin.tabs.overview, icon: ShieldCheck },
    { id: 'announcements', label: t.admin.tabs.announcements, icon: Megaphone },
    { id: 'finance', label: t.admin.tabs.finance, icon: Wallet },
    { id: 'calendar', label: t.admin.tabs.calendar, icon: CalendarDays },
    { id: 'history', label: t.admin.tabs.history, icon: BookOpen },
    { id: 'members', label: t.admin.tabs.members, icon: Users },
    { id: 'audit', label: t.admin.tabs.audit, icon: History },
    ...(isSuperAdmin
      ? [{ id: 'superAdmin' as AdminTab, label: t.admin.tabs.superAdmin, icon: UserPlus }]
      : []),
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs font-semibold text-emerald-700">
          {isSuperAdmin ? t.auth.superAdminBadge : t.auth.adminBadge} · {user?.email}
        </div>
        <h1 className="text-2xl font-bold text-[#0A192F] mt-0.5">{t.admin.title}</h1>
        <p className="text-sm text-slate-600 mt-1">{t.admin.subtitle}</p>
      </div>

      {/* Admin Sub-Navigation */}
      <div className="sk-card rounded-2xl p-2 flex flex-wrap gap-1.5">
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setErrorMsg(null);
                setStatusMsg(null);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[#0A192F] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-[#0A192F]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {statusMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
          {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800">
          {errorMsg}
        </div>
      )}

      {/* TAB: OVERVIEW */}
      {tab === 'overview' && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="sk-card rounded-2xl p-5">
            <div className="text-xs text-slate-500">{t.admin.tabs.announcements}</div>
            <div className="text-2xl font-bold font-mono-nums text-[#0A192F] mt-1">
              {announcements.length}
            </div>
          </div>
          <div className="sk-card rounded-2xl p-5">
            <div className="text-xs text-slate-500">{t.admin.tabs.finance}</div>
            <div className="text-2xl font-bold font-mono-nums text-[#0A192F] mt-1">
              {transactions.filter((x) => x.status === 'active').length}
            </div>
          </div>
          <div className="sk-card rounded-2xl p-5">
            <div className="text-xs text-slate-500">{t.admin.tabs.calendar}</div>
            <div className="text-2xl font-bold font-mono-nums text-[#0A192F] mt-1">
              {events.length}
            </div>
          </div>
          <div className="sk-card rounded-2xl p-5">
            <div className="text-xs text-slate-500">{t.admin.tabs.audit}</div>
            <div className="text-2xl font-bold font-mono-nums text-[#0A192F] mt-1">
              {auditLogs.length}
            </div>
          </div>
        </div>
      )}

      {/* TAB: ANNOUNCEMENTS */}
      {tab === 'announcements' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveAnnouncement}
            className="lg:col-span-6 sk-card rounded-2xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0A192F]">
                {editingAnnId ? t.admin.edit : t.admin.addNew}
              </h2>
              {editingAnnId && (
                <button
                  type="button"
                  onClick={resetAnnForm}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                >
                  {t.admin.cancel}
                </button>
              )}
            </div>

            <TrilingualInputs
              label="Title"
              value={annTitle}
              onChange={setAnnTitle}
              required
              maxLength={300}
            />
            <TrilingualInputs
              label="Content"
              value={annContent}
              onChange={setAnnContent}
              multiline
              required
              maxLength={5000}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Category
                </label>
                <select
                  value={annCategory}
                  onChange={(e) => setAnnCategory(e.target.value as AnnouncementCategory)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  {Object.entries(t.announcements.categories).map(([k, lbl]) => (
                    <option key={k} value={k}>
                      {lbl}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.admin.uploadImage}
                </label>
                <label className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-dashed border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer">
                  <Upload className="w-4 h-4" />
                  {uploadingField === 'announcements' ? t.admin.uploading : t.admin.uploadImage}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageUpload(e, 'announcements', setAnnImageUrl)}
                  />
                </label>
              </div>
            </div>

            <div>
              <input
                type="text"
                value={annImageUrl}
                onChange={(e) => setAnnImageUrl(e.target.value)}
                placeholder={t.admin.storageFallbackHint}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
              <div className="flex flex-wrap gap-2 mt-2">
                <button
                  type="button"
                  onClick={() =>
                    setAnnImageUrl('/src/assets/images/announcement_gotong_royong_1796736921215.jpg')
                  }
                  className="text-[11px] font-medium text-emerald-700 hover:underline"
                >
                  Use Gotong-Royong Photo
                </button>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() =>
                    setAnnImageUrl('/src/assets/images/announcement_ramadan_iftar_1796736922039.jpg')
                  }
                  className="text-[11px] font-medium text-emerald-700 hover:underline"
                >
                  Use Community Iftar Photo
                </button>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={annPinned}
                  onChange={(e) => setAnnPinned(e.target.checked)}
                />
                {t.admin.pinImportant}
              </label>
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={annPublished}
                  onChange={(e) => setAnnPublished(e.target.checked)}
                />
                {t.admin.publishImmediately}
              </label>
              {!editingAnnId && (
                <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={annNotify}
                    onChange={(e) => setAnnNotify(e.target.checked)}
                  />
                  {t.admin.sendPushNote}
                </label>
              )}
            </div>

            <button
              type="submit"
              disabled={annSaving}
              className="w-full py-2.5 rounded-xl bg-[#0A192F] text-white text-sm font-semibold hover:bg-[#13294B]"
            >
              {annSaving ? t.common.loading : t.admin.save}
            </button>
          </form>

          <div className="lg:col-span-6 space-y-3">
            {announcements.map((item) => (
              <div
                key={item.id}
                className="sk-card rounded-2xl p-4 flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-xs text-slate-500">
                    {item.pinned ? `${t.announcements.pinnedBadge} · ` : ''}
                    {t.announcements.categories[item.category]} ·{' '}
                    {item.published ? 'Published' : 'Draft'}
                  </div>
                  <div className="text-sm font-bold text-[#0A192F] mt-0.5 truncate">
                    {pickTrilingual(item.title, language)}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={async () => {
                      await updateDoc(doc(db, 'announcements', item.id), {
                        pinned: !item.pinned,
                        updatedAt: serverTimestamp(),
                      });
                      await recordAuditLog({
                        action: 'pin',
                        collectionName: 'announcements',
                        recordId: item.id,
                        recordSummary: `${!item.pinned ? 'Pinned' : 'Unpinned'}: ${item.title.ms}`,
                      });
                    }}
                    title="Pin / Unpin"
                    className={`p-2 rounded-lg hover:bg-slate-100 ${
                      item.pinned ? 'text-amber-600' : 'text-slate-400'
                    }`}
                  >
                    <Pin className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEditAnnouncement(item)}
                    className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setConfirmState({
                        open: true,
                        title: t.admin.deleteBtn,
                        message: t.admin.confirmDelete,
                        confirmLabel: t.admin.deleteBtn,
                        onConfirm: async () => {
                          await deleteDoc(doc(db, 'announcements', item.id));
                          await recordAuditLog({
                            action: 'delete',
                            collectionName: 'announcements',
                            recordId: item.id,
                            recordSummary: item.title.ms || item.title.th,
                          });
                          setConfirmState(null);
                        },
                      })
                    }
                    className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: FINANCE */}
      {tab === 'finance' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveTx}
            className="lg:col-span-5 sk-card rounded-2xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0A192F]">
                {editingTxId ? t.admin.edit : t.admin.addNew}
              </h2>
              {editingTxId && (
                <button
                  type="button"
                  onClick={resetTxForm}
                  className="text-xs font-semibold text-slate-500"
                >
                  {t.admin.cancel}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.finance.type}
                </label>
                <select
                  value={txType}
                  onChange={(e) => setTxType(e.target.value as TransactionType)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  <option value="income">{t.finance.income}</option>
                  <option value="expense">{t.finance.expense}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.finance.date}
                </label>
                <input
                  type="date"
                  required
                  value={txDate}
                  onChange={(e) => setTxDate(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.finance.category}
                </label>
                <select
                  value={txCategory}
                  onChange={(e) => setTxCategory(e.target.value as FinanceCategory)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  {Object.entries(t.finance.categories).map(([k, lbl]) => (
                    <option key={k} value={k}>
                      {lbl}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.finance.amount}
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  required
                  value={txAmount}
                  onChange={(e) => setTxAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-mono-nums"
                />
              </div>
            </div>

            <TrilingualInputs
              label={t.finance.description}
              value={txDesc}
              onChange={setTxDesc}
              required
              maxLength={1000}
            />

            <div className="space-y-2">
              <label className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-dashed border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer">
                <Upload className="w-4 h-4" />
                {uploadingField === 'receipts' ? t.admin.uploading : t.admin.uploadImage}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageUpload(e, 'receipts', setTxReceiptUrl)}
                />
              </label>
              <input
                type="text"
                value={txReceiptUrl}
                onChange={(e) => setTxReceiptUrl(e.target.value)}
                placeholder={t.admin.storageFallbackHint}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>

            <button
              type="submit"
              disabled={txSaving}
              className="w-full py-2.5 rounded-xl bg-[#0A192F] text-white text-sm font-semibold hover:bg-[#13294B]"
            >
              {txSaving ? t.common.loading : t.admin.save}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className={`sk-card rounded-2xl p-4 flex items-center justify-between gap-3 ${
                  tx.status === 'voided' ? 'opacity-60' : ''
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs text-slate-500 font-mono-nums">
                    {tx.txCode} · {tx.date} · {t.finance.categories[tx.category]}
                  </div>
                  <div className="text-sm font-bold text-[#0A192F] truncate mt-0.5">
                    {pickTrilingual(tx.description, language)}
                  </div>
                  {tx.status === 'voided' && (
                    <div className="text-xs text-rose-700 mt-0.5">
                      {t.finance.voidedBadge} {tx.voidReason ? `· ${tx.voidReason}` : ''}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`text-sm font-bold font-mono-nums ${
                      tx.type === 'income' ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '-'}
                    {tx.amount.toLocaleString()} THB
                  </span>
                  {tx.status === 'active' && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleEditTx(tx)}
                        className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmState({
                            open: true,
                            title: t.admin.voidBtn,
                            message: t.admin.confirmVoid,
                            requireReason: true,
                            confirmLabel: t.admin.voidBtn,
                            onConfirm: async (reason) => {
                              await updateDoc(doc(db, 'financial_transactions', tx.id), {
                                status: 'voided',
                                voidReason: (reason || 'Voided by admin').slice(0, 300),
                                updatedAt: serverTimestamp(),
                              });
                              await recordAuditLog({
                                action: 'void',
                                collectionName: 'financial_transactions',
                                recordId: tx.id,
                                recordSummary: `Voided ${tx.txCode} (${tx.amount} THB)`,
                                previousValue: 'active',
                                newValue: `voided: ${reason || ''}`,
                              });
                              setConfirmState(null);
                            },
                          })
                        }
                        title={t.admin.voidBtn}
                        className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                      >
                        <Ban className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: CALENDAR */}
      {tab === 'calendar' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveEvent}
            className="lg:col-span-6 sk-card rounded-2xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0A192F]">
                {editingEvId ? t.admin.edit : t.admin.addNew}
              </h2>
              {editingEvId && (
                <button
                  type="button"
                  onClick={resetEvForm}
                  className="text-xs font-semibold text-slate-500"
                >
                  {t.admin.cancel}
                </button>
              )}
            </div>

            <TrilingualInputs label="Event Title" value={evTitle} onChange={setEvTitle} required />
            <TrilingualInputs
              label="Event Description"
              value={evDesc}
              onChange={setEvDesc}
              multiline
              required
            />
            <TrilingualInputs
              label={t.calendar.location}
              value={evLocation}
              onChange={setEvLocation}
              required
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.finance.date}
                </label>
                <input
                  type="date"
                  required
                  value={evDate}
                  onChange={(e) => setEvDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Start</label>
                <input
                  type="time"
                  required
                  value={evStart}
                  onChange={(e) => setEvStart(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">End</label>
                <input
                  type="time"
                  required
                  value={evEnd}
                  onChange={(e) => setEvEnd(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Category
                </label>
                <select
                  value={evCat}
                  onChange={(e) => setEvCat(e.target.value as CalendarCategory)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  {Object.entries(t.calendar.categories).map(([k, lbl]) => (
                    <option key={k} value={k}>
                      {lbl}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={evPublished}
                  onChange={(e) => setEvPublished(e.target.checked)}
                />
                {t.admin.publishImmediately}
              </label>
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={evNotify}
                  onChange={(e) => setEvNotify(e.target.checked)}
                />
                {t.admin.sendPushNote}
              </label>
            </div>

            <button
              type="submit"
              disabled={evSaving}
              className="w-full py-2.5 rounded-xl bg-[#0A192F] text-white text-sm font-semibold hover:bg-[#13294B]"
            >
              {evSaving ? t.common.loading : t.admin.save}
            </button>
          </form>

          <div className="lg:col-span-6 space-y-3">
            {events.map((ev) => (
              <div
                key={ev.id}
                className="sk-card rounded-2xl p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-xs text-slate-500 font-mono-nums">
                    {ev.date} · {ev.startTime}–{ev.endTime} · {t.calendar.categories[ev.category]}
                  </div>
                  <div className="text-sm font-bold text-[#0A192F] truncate mt-0.5">
                    {pickTrilingual(ev.title, language)}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleEditEvent(ev)}
                    className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setConfirmState({
                        open: true,
                        title: t.admin.deleteBtn,
                        message: t.admin.confirmDelete,
                        confirmLabel: t.admin.deleteBtn,
                        onConfirm: async () => {
                          await deleteDoc(doc(db, 'calendar_events', ev.id));
                          await recordAuditLog({
                            action: 'delete',
                            collectionName: 'calendar_events',
                            recordId: ev.id,
                            recordSummary: ev.title.ms || ev.title.th,
                          });
                          setConfirmState(null);
                        },
                      })
                    }
                    className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: HISTORY */}
      {tab === 'history' && (
        <div className="space-y-4">
          <div className="sk-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-[#0A192F]">{t.history.title}</h2>
              <p className="text-xs text-slate-600 mt-0.5">{t.history.subtitle}</p>
            </div>
            <button
              type="button"
              disabled={histSaving}
              onClick={handleSeedHistory}
              className="px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              {t.admin.seedHistoryBtn}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {historyPeriods.map((period) => (
              <div
                key={period.id}
                className="sk-card rounded-2xl p-5 flex items-start justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-semibold text-emerald-700">
                    {pickTrilingual(period.eraLabel, language)}
                  </div>
                  <div className="text-sm font-bold text-[#0A192F] mt-0.5">
                    {pickTrilingual(period.title, language)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingPeriod(period)}
                  className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 shrink-0"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {editingPeriod && (
            <form
              onSubmit={handleSavePeriod}
              className="sk-card rounded-2xl p-6 space-y-4 border-2 border-[#0A192F]"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#0A192F]">
                  {t.admin.edit}: {editingPeriod.slug}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingPeriod(null)}
                  className="text-xs font-semibold text-slate-500"
                >
                  {t.admin.cancel}
                </button>
              </div>
              <TrilingualInputs
                label="Title"
                value={editingPeriod.title}
                onChange={(v) => setEditingPeriod({ ...editingPeriod, title: v })}
                required
              />
              <TrilingualInputs
                label={t.history.explanation}
                value={editingPeriod.explanation}
                onChange={(v) => setEditingPeriod({ ...editingPeriod, explanation: v })}
                multiline
                required
                maxLength={5000}
              />
              <TrilingualInputs
                label={t.history.historiographyLabel}
                value={editingPeriod.historiographyNote}
                onChange={(v) => setEditingPeriod({ ...editingPeriod, historiographyNote: v })}
                multiline
                required
                maxLength={2000}
              />
              <button
                type="submit"
                disabled={histSaving}
                className="px-6 py-2.5 rounded-xl bg-[#0A192F] text-white text-sm font-semibold"
              >
                {t.admin.save}
              </button>
            </form>
          )}
        </div>
      )}

      {/* TAB: MEMBERS */}
      {tab === 'members' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveMember}
            className="lg:col-span-5 sk-card rounded-2xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0A192F]">
                {editingMember ? t.admin.edit : t.admin.addNew}
              </h2>
              {editingMember && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingMember(null);
                    setNewMemberName('');
                    setMemberPos(emptyTri());
                    setMemberResp(emptyTri());
                  }}
                  className="text-xs font-semibold text-slate-500"
                >
                  {t.admin.cancel}
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Display Name
              </label>
              <input
                type="text"
                required
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
              <select
                value={newMemberCat}
                onChange={(e) => setNewMemberCat(e.target.value as MemberCategory)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="committee">{t.members.categories.committee}</option>
                <option value="pemuda">{t.members.categories.pemuda}</option>
                <option value="member">{t.members.categories.member}</option>
              </select>
            </div>

            <TrilingualInputs label="Position" value={memberPos} onChange={setMemberPos} />
            <TrilingualInputs
              label={t.members.responsibilities}
              value={memberResp}
              onChange={setMemberResp}
              multiline
            />

            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={memberConsent}
                onChange={(e) => setMemberConsent(e.target.checked)}
              />
              {t.members.contactConsent}
            </label>
            {memberConsent && (
              <input
                type="text"
                value={memberContact}
                onChange={(e) => setMemberContact(e.target.value)}
                placeholder="Public Phone / LINE / WhatsApp"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#0A192F] text-white text-sm font-semibold"
            >
              {t.admin.save}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {members.map((m) => (
              <div
                key={m.id}
                className="sk-card rounded-2xl p-4 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-semibold text-emerald-700">
                    {t.members.categories[m.category]}
                  </div>
                  <div className="text-sm font-bold text-[#0A192F]">{m.displayName}</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEditingMember(m);
                    setNewMemberName(m.displayName);
                    setNewMemberCat(m.category);
                    setMemberPos(m.position || emptyTri());
                    setMemberResp(m.responsibilities || emptyTri());
                    setMemberConsent(m.consentContact);
                    setMemberContact(m.publicContact || '');
                  }}
                  className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: AUDIT LOGS */}
      {tab === 'audit' && (
        <div className="sk-card rounded-2xl overflow-hidden">
          {auditLogs.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">{t.admin.auditEmpty}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse text-xs">
                <thead>
                  <tr className="bg-[#F4F6F9] border-b border-slate-200 text-slate-600">
                    <th className="py-3 px-4 text-start">Actor</th>
                    <th className="py-3 px-4 text-start">Action</th>
                    <th className="py-3 px-4 text-start">Collection</th>
                    <th className="py-3 px-4 text-start">Summary</th>
                    <th className="py-3 px-4 text-start">Delta</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {auditLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="py-3 px-4 font-medium text-[#0A192F]">
                        <div>{log.actorName}</div>
                        <div className="text-[11px] text-slate-500">{log.actorEmail}</div>
                      </td>
                      <td className="py-3 px-4 font-mono-nums font-semibold text-emerald-700">
                        {log.action}
                      </td>
                      <td className="py-3 px-4 font-mono-nums text-slate-600">
                        {log.collectionName}
                      </td>
                      <td className="py-3 px-4 text-[#0A192F]">{log.recordSummary}</td>
                      <td className="py-3 px-4 text-slate-500">
                        {log.previousValue ? `${log.previousValue} → ` : ''}
                        {log.newValue || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB: SUPER ADMIN */}
      {tab === 'superAdmin' && isSuperAdmin && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Appoint / Revoke Admins */}
          <div className="sk-card rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="text-base font-bold text-[#0A192F]">{t.admin.grantAdminTitle}</h2>
              <p className="text-xs text-slate-500 mt-1">{t.admin.superAdminOnly}</p>
            </div>

            <form onSubmit={handleGrantAdmin} className="space-y-3">
              <input
                type="email"
                required
                value={grantEmail}
                onChange={(e) => setGrantEmail(e.target.value)}
                placeholder={t.admin.adminEmailPlaceholder}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
              <input
                type="text"
                required
                value={grantName}
                onChange={(e) => setGrantName(e.target.value)}
                placeholder={t.admin.adminNamePlaceholder}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#0A192F] text-white text-sm font-semibold hover:bg-[#13294B]"
              >
                {t.admin.grantAdminBtn}
              </button>
            </form>

            <div className="pt-3 border-t border-slate-200 space-y-2.5">
              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-[#0A192F]">{BOOTSTRAPPED_SUPER_ADMIN_EMAIL}</div>
                  <div className="text-emerald-800">{t.auth.superAdminBadge}</div>
                </div>
              </div>

              {adminRoles.map((ar) => (
                <div
                  key={ar.id}
                  className="p-3 rounded-xl bg-[#F4F6F9] border border-slate-200 flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <div className="font-bold text-[#0A192F]">{ar.displayName}</div>
                    <div className="text-slate-500">{ar.email}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setConfirmState({
                        open: true,
                        title: t.admin.revokeBtn,
                        message: `Revoke Admin privileges from ${ar.email}?`,
                        confirmLabel: t.admin.revokeBtn,
                        onConfirm: async () => {
                          await deleteDoc(doc(db, 'admin_roles', ar.id));
                          await recordAuditLog({
                            action: 'revoke_admin',
                            collectionName: 'admin_roles',
                            recordId: ar.id,
                            recordSummary: `Revoked Admin privilege from ${ar.email}`,
                          });
                          setConfirmState(null);
                        },
                      })
                    }
                    className="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 font-semibold hover:bg-rose-100"
                  >
                    {t.admin.revokeBtn}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Village & Prayer Settings */}
          <form onSubmit={handleSaveSettings} className="sk-card rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-[#0A192F]">{t.admin.settingsTitle}</h2>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Village Name
              </label>
              <input
                type="text"
                required
                value={cfgVillage}
                onChange={(e) => setCfgVillage(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <TrilingualInputs
              label={t.prayer.location}
              value={cfgLocation}
              onChange={setCfgLocation}
              required
            />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Latitude
                </label>
                <input
                  type="number"
                  step="0.0001"
                  required
                  value={cfgLat}
                  onChange={(e) => setCfgLat(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-mono-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Longitude
                </label>
                <input
                  type="number"
                  step="0.0001"
                  required
                  value={cfgLng}
                  onChange={(e) => setCfgLng(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-mono-nums"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.prayer.method}
              </label>
              <select
                value={cfgMethod}
                onChange={(e) => setCfgMethod(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              >
                {PRAYER_METHODS.map((pm) => (
                  <option key={pm.id} value={pm.id}>
                    {pm.name}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={cfgFcm}
                onChange={(e) => setCfgFcm(e.target.checked)}
              />
              Enable Community Push Notification Broadcasts
            </label>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#0A192F] text-white text-sm font-semibold hover:bg-[#13294B]"
            >
              {t.admin.save}
            </button>
          </form>
        </div>
      )}

      {confirmState && (
        <ConfirmDialog
          open={confirmState.open}
          title={confirmState.title}
          message={confirmState.message}
          requireReason={confirmState.requireReason}
          reasonPlaceholder={t.admin.voidReasonPrompt}
          confirmLabel={confirmState.confirmLabel}
          onConfirm={confirmState.onConfirm}
          onCancel={() => setConfirmState(null)}
        />
      )}
    </div>
  );
}

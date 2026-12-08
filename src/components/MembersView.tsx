import { useMemo, useState } from 'react';
import { doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { Edit3, Lock, Phone, Shield, Users, X } from 'lucide-react';
import { MemberCategory, SCHEMA_LIMITS, UserPublicProfile } from '../types';
import { useApp } from '../contexts/AppContext';
import { pickTrilingual } from '../i18n/translations';
import { OperationType, db, handleFirestoreError } from '../lib/firebase';

export function MembersView() {
  const { t, language, members, user, dataLoading } = useApp();
  const [category, setCategory] = useState<'all' | MemberCategory>('all');
  const [editingSelf, setEditingSelf] = useState(false);

  const myProfile = useMemo(
    () => (user ? members.find((m) => m.uid === user.uid) : undefined),
    [members, user],
  );

  const [displayName, setDisplayName] = useState('');
  const [bioTh, setBioTh] = useState('');
  const [bioMs, setBioMs] = useState('');
  const [bioJawi, setBioJawi] = useState('');
  const [consentContact, setConsentContact] = useState(false);
  const [publicContact, setPublicContact] = useState('');
  const [saving, setSaving] = useState(false);

  const openSelfEdit = (profile: UserPublicProfile) => {
    setDisplayName(profile.displayName || '');
    setBioTh(profile.bio?.th || '');
    setBioMs(profile.bio?.ms || '');
    setBioJawi(profile.bio?.jawi || '');
    setConsentContact(Boolean(profile.consentContact));
    setPublicContact(profile.publicContact || '');
    setEditingSelf(true);
  };

  const handleSaveSelf = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !myProfile) return;
    setSaving(true);
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        displayName: displayName.trim().slice(0, SCHEMA_LIMITS.maxDisplayName) || myProfile.displayName,
        bio: {
          th: bioTh.trim().slice(0, 1000),
          ms: bioMs.trim().slice(0, 1000),
          jawi: bioJawi.trim().slice(0, 1000),
        },
        consentContact,
        publicContact: consentContact ? publicContact.trim().slice(0, 160) : '',
        updatedAt: serverTimestamp(),
      });
      setEditingSelf(false);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
    } finally {
      setSaving(false);
    }
  };

  const categories: ('all' | MemberCategory)[] = [
    'all',
    'super_admin',
    'admin',
    'committee',
    'pemuda',
    'member',
  ];

  const filtered = useMemo(() => {
    return members.filter((m) => (category === 'all' ? true : m.category === category));
  }, [members, category]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0A192F]">{t.members.title}</h1>
          <p className="text-sm text-slate-600 mt-1">{t.members.subtitle}</p>
        </div>

        {myProfile && (
          <button
            type="button"
            onClick={() => openSelfEdit(myProfile)}
            className="px-4 py-2.5 rounded-xl bg-[#0A192F] text-white text-xs font-semibold hover:bg-[#13294B] inline-flex items-center gap-2"
          >
            <Edit3 className="w-4 h-4" />
            {t.members.editMyProfile}
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
              category === cat
                ? 'bg-[#0A192F] text-white'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat === 'all' ? t.members.allCategories : t.members.categories[cat]}
          </button>
        ))}
      </div>

      {dataLoading ? (
        <div className="sk-card rounded-2xl p-10 text-center text-sm text-slate-500">
          {t.common.loading}
        </div>
      ) : filtered.length === 0 ? (
        <div className="sk-card rounded-2xl p-12 text-center">
          <Users className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-[#0A192F]">{t.members.emptyTitle}</h3>
          <p className="text-xs text-slate-500 mt-1">{t.members.emptyBody}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((m) => (
            <div key={m.id} className="sk-card rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-3.5">
                  {m.photoUrl ? (
                    <img
                      src={m.photoUrl}
                      alt={m.displayName}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-full object-cover border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-[#0A192F] text-white flex items-center justify-center font-bold text-lg shrink-0">
                      {m.displayName.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-emerald-700 inline-flex items-center gap-1">
                      {(m.category === 'super_admin' || m.category === 'admin') && (
                        <Shield className="w-3.5 h-3.5" />
                      )}
                      {t.members.categories[m.category] || m.category}
                    </div>
                    <h2 className="text-base font-bold text-[#0A192F] truncate">
                      {m.displayName}
                    </h2>
                    {m.position && (
                      <div className="text-xs text-slate-500 truncate">
                        {pickTrilingual(m.position, language)}
                      </div>
                    )}
                  </div>
                </div>

                {m.responsibilities && pickTrilingual(m.responsibilities, language) && (
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <div className="text-[11px] font-semibold text-slate-500">
                      {t.members.responsibilities}
                    </div>
                    <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                      {pickTrilingual(m.responsibilities, language)}
                    </p>
                  </div>
                )}

                {m.bio && pickTrilingual(m.bio, language) && (
                  <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                    {pickTrilingual(m.bio, language)}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 text-xs">
                {m.consentContact && m.publicContact ? (
                  <div className="inline-flex items-center gap-1.5 text-emerald-800 font-medium">
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>{m.publicContact}</span>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-1.5 text-slate-400">
                    <Lock className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.members.contactPrivate}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Self Profile Edit Modal */}
      {editingSelf && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-xs">
          <form
            onSubmit={handleSaveSelf}
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-[#0A192F]">{t.members.editMyProfile}</h3>
              <button
                type="button"
                onClick={() => setEditingSelf(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Display Name
              </label>
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Bio ({t.admin.thLabel})
                </label>
                <textarea
                  rows={2}
                  value={bioTh}
                  onChange={(e) => setBioTh(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Bio ({t.admin.msLabel})
                </label>
                <textarea
                  rows={2}
                  value={bioMs}
                  onChange={(e) => setBioMs(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Bio ({t.admin.jawiLabel})
                </label>
                <textarea
                  rows={2}
                  dir="rtl"
                  value={bioJawi}
                  onChange={(e) => setBioJawi(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-jawi"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={consentContact}
                onChange={(e) => setConsentContact(e.target.checked)}
              />
              {t.members.contactConsent}
            </label>

            {consentContact && (
              <div>
                <input
                  type="text"
                  value={publicContact}
                  onChange={(e) => setPublicContact(e.target.value)}
                  placeholder="Phone / WhatsApp / LINE"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingSelf(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700"
              >
                {t.admin.cancel}
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-xl bg-[#0A192F] text-white text-xs font-semibold hover:bg-[#13294B]"
              >
                {saving ? t.common.loading : t.admin.save}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

import { useMemo, useState } from 'react';
import { Megaphone, Pin } from 'lucide-react';
import { AnnouncementCategory } from '../types';
import { useApp } from '../contexts/AppContext';
import { pickTrilingual } from '../i18n/translations';

function formatDate(ts: unknown, lang: string): string {
  if (!ts) return '';
  try {
    const d =
      typeof ts === 'object' && ts !== null && 'toDate' in ts
        ? (ts as { toDate: () => Date }).toDate()
        : new Date(ts as string | number);
    return new Intl.DateTimeFormat(lang === 'th' ? 'th-TH' : 'ms-MY', {
      dateStyle: 'medium',
      timeZone: 'Asia/Bangkok',
    }).format(d);
  } catch {
    return '';
  }
}

export function AnnouncementsView() {
  const { t, language, announcements, dataLoading } = useApp();
  const [category, setCategory] = useState<'all' | AnnouncementCategory>('all');

  const categories: ('all' | AnnouncementCategory)[] = [
    'all',
    'general',
    'community',
    'meetings',
    'religious',
    'emergency',
    'pemuda',
  ];

  const visible = useMemo(() => {
    return announcements.filter((a) => {
      if (!a.published) return false;
      if (category !== 'all' && a.category !== category) return false;
      return true;
    });
  }, [announcements, category]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0A192F]">{t.announcements.title}</h1>
        <p className="text-sm text-slate-600 mt-1">{t.announcements.subtitle}</p>
      </div>

      {/* Category Filter Buttons */}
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
            {cat === 'all' ? t.announcements.allCategories : t.announcements.categories[cat]}
          </button>
        ))}
      </div>

      {dataLoading ? (
        <div className="sk-card rounded-2xl p-10 text-center text-sm text-slate-500">
          {t.common.loading}
        </div>
      ) : visible.length === 0 ? (
        <div className="sk-card rounded-2xl p-12 text-center">
          <Megaphone className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-[#0A192F]">{t.announcements.emptyTitle}</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
            {t.announcements.emptyBody}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visible.map((item) => (
            <article key={item.id} className="sk-card rounded-2xl overflow-hidden flex flex-col">
              {item.imageUrl ? (
                <div className="h-52 bg-slate-100 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={pickTrilingual(item.title, language)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : null}

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                    {item.pinned && (
                      <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                        <Pin className="w-3.5 h-3.5" />
                        {t.announcements.pinnedBadge}
                      </span>
                    )}
                    {item.pinned && <span aria-hidden="true">·</span>}
                    <span className="font-semibold text-emerald-700">
                      {t.announcements.categories[item.category] || item.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{formatDate(item.createdAt, language)}</span>
                  </div>

                  <h2 className="text-lg font-bold text-[#0A192F] leading-snug">
                    {pickTrilingual(item.title, language)}
                  </h2>

                  <p className="text-sm text-slate-700 mt-2.5 leading-relaxed whitespace-pre-line">
                    {pickTrilingual(item.content, language)}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs text-slate-500">
                  {t.announcements.byAuthor} <span className="font-semibold text-[#0A192F]">{item.authorName}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import { BookOpen, Info, Landmark, ScrollText, Users } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { pickTrilingual } from '../i18n/translations';

export function PataniHistoryView() {
  const { t, language, historyPeriods, isHistoryFromDb } = useApp();
  const [selectedSlug, setSelectedSlug] = useState<string>(
    historyPeriods[0]?.slug || 'langkasuka',
  );

  const activePeriod =
    historyPeriods.find((p) => p.slug === selectedSlug) || historyPeriods[0];

  if (!activePeriod) return null;

  const keyEvents =
    language === 'th'
      ? activePeriod.keyEventsTh || activePeriod.keyEventsMs || []
      : language === 'jawi'
        ? activePeriod.keyEventsJawi || activePeriod.keyEventsMs || []
        : activePeriod.keyEventsMs || activePeriod.keyEventsTh || [];

  const figures =
    language === 'th'
      ? activePeriod.verifiedFiguresTh || activePeriod.verifiedFiguresMs || []
      : language === 'jawi'
        ? activePeriod.verifiedFiguresJawi || activePeriod.verifiedFiguresMs || []
        : activePeriod.verifiedFiguresMs || activePeriod.verifiedFiguresTh || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0A192F]">{t.history.title}</h1>
          <p className="text-sm text-slate-600 mt-1">{t.history.subtitle}</p>
        </div>
        {!isHistoryFromDb && (
          <span className="text-xs font-medium text-slate-500">
            {t.history.referenceBadge}
          </span>
        )}
      </div>

      {/* Interactive Horizontal Timeline Selector */}
      <div className="sk-card rounded-2xl p-3 overflow-x-auto">
        <div className="flex items-stretch gap-2 min-w-max">
          {historyPeriods.map((period) => {
            const isSelected = period.slug === activePeriod.slug;
            return (
              <button
                key={period.id}
                type="button"
                onClick={() => setSelectedSlug(period.slug)}
                className={`px-4 py-3 rounded-xl text-start transition-colors min-w-[180px] max-w-[230px] border ${
                  isSelected
                    ? 'bg-[#0A192F] text-white border-[#0A192F]'
                    : 'bg-[#F4F6F9] text-[#0A192F] border-slate-200/70 hover:bg-slate-100'
                }`}
              >
                <div
                  className={`text-[11px] font-semibold truncate ${
                    isSelected ? 'text-[#E5C16C]' : 'text-emerald-700'
                  }`}
                >
                  {pickTrilingual(period.eraLabel, language)}
                </div>
                <div className="text-xs font-bold mt-1 line-clamp-1">
                  {pickTrilingual(period.approxDate, language)}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Historical Period Monograph Card */}
      <article className="sk-card rounded-3xl overflow-hidden">
        {activePeriod.imageUrl && (
          <div className="relative h-60 sm:h-80 w-full bg-[#0A192F] overflow-hidden">
            <img
              src={activePeriod.imageUrl}
              alt={pickTrilingual(activePeriod.title, language)}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/90 via-[#0A192F]/35 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white">
              <div className="text-xs font-semibold text-[#E5C16C]">
                {pickTrilingual(activePeriod.eraLabel, language)} ·{' '}
                {pickTrilingual(activePeriod.approxDate, language)}
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mt-1 text-balance">
                {pickTrilingual(activePeriod.title, language)}
              </h2>
            </div>
          </div>
        )}

        <div className="p-6 sm:p-8 space-y-7">
          {!activePeriod.imageUrl && (
            <div className="border-b border-slate-200 pb-5">
              <div className="text-xs font-semibold text-emerald-700">
                {pickTrilingual(activePeriod.eraLabel, language)} ·{' '}
                {pickTrilingual(activePeriod.approxDate, language)}
              </div>
              <h2 className="text-2xl font-bold text-[#0A192F] mt-1">
                {pickTrilingual(activePeriod.title, language)}
              </h2>
            </div>
          )}

          {/* Summary & Explanation */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
              <Landmark className="w-4 h-4" />
              <span>{t.history.explanation}</span>
            </div>
            <p className="text-base font-medium text-[#0A192F] leading-relaxed">
              {pickTrilingual(activePeriod.summary, language)}
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {pickTrilingual(activePeriod.explanation, language)}
            </p>
          </div>

          {/* Key Events & Verified Historical Figures */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2 border-t border-slate-200">
            <div>
              <h3 className="text-sm font-bold text-[#0A192F] flex items-center gap-2 mb-3">
                <ScrollText className="w-4 h-4 text-emerald-700" />
                {t.history.keyEvents}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {keyEvents.map((evt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono-nums text-xs font-bold text-emerald-700 mt-1 shrink-0">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{evt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#0A192F] flex items-center gap-2 mb-3">
                <Users className="w-4 h-4 text-amber-700" />
                {t.history.verifiedFigures}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {figures.map((fig, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono-nums text-xs font-bold text-amber-700 mt-1 shrink-0">
                      —
                    </span>
                    <span>{fig}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Historiography / Evidence vs Legend Distinction */}
          <div className="p-5 rounded-2xl bg-[#F4F6F9] border border-slate-200/90 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0A192F]">
              <Info className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{t.history.historiographyLabel}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {pickTrilingual(activePeriod.historiographyNote, language)}
            </p>
          </div>

          {/* Verified Academic Sources */}
          <div className="pt-2 border-t border-slate-200">
            <h3 className="text-xs font-bold text-slate-500 flex items-center gap-2 mb-2.5">
              <BookOpen className="w-4 h-4" />
              {t.history.sourcesLabel}
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {activePeriod.sources.map((src, idx) => (
                <li key={idx}>• {src}</li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}

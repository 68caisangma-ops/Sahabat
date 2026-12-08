import { useMemo, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { pickTrilingual } from '../i18n/translations';

type ViewMode = 'monthly' | 'weekly' | 'daily' | 'upcoming';

export function CalendarView() {
  const { t, language, events, dataLoading } = useApp();
  const [mode, setMode] = useState<ViewMode>('monthly');

  const todayIso = useMemo(
    () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok' }).format(new Date()),
    [],
  );

  const [selectedDate, setSelectedDate] = useState<string>(todayIso);
  const [cursorMonth, setCursorMonth] = useState<Date>(() => {
    const [y, m] = todayIso.split('-').map(Number);
    return new Date(y, (m || 1) - 1, 1);
  });

  const publishedEvents = useMemo(() => events.filter((e) => e.published), [events]);

  const monthGrid = useMemo(() => {
    const year = cursorMonth.getFullYear();
    const month = cursorMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: { iso: string; day: number }[] = [];
    for (let i = 0; i < firstDay; i++) {
      cells.push({ iso: '', day: 0 });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({ iso, day: d });
    }
    return cells;
  }, [cursorMonth]);

  const weekRange = useMemo(() => {
    const base = new Date(`${selectedDate}T00:00:00`);
    const day = base.getDay();
    const start = new Date(base);
    start.setDate(base.getDate() - day);
    const days: string[] = [];
    for (let i = 0; i < 7; i++) {
      const cur = new Date(start);
      cur.setDate(start.getDate() + i);
      days.push(
        `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, '0')}-${String(cur.getDate()).padStart(2, '0')}`,
      );
    }
    return days;
  }, [selectedDate]);

  const displayedEvents = useMemo(() => {
    if (mode === 'upcoming') {
      return publishedEvents.filter((e) => e.date >= todayIso);
    }
    if (mode === 'daily') {
      return publishedEvents.filter((e) => e.date === selectedDate);
    }
    if (mode === 'weekly') {
      return publishedEvents.filter((e) => weekRange.includes(e.date));
    }
    return publishedEvents.filter((e) => e.date === selectedDate);
  }, [mode, publishedEvents, selectedDate, todayIso, weekRange]);

  const monthLabel = new Intl.DateTimeFormat(language === 'th' ? 'th-TH' : 'ms-MY', {
    month: 'long',
    year: 'numeric',
  }).format(cursorMonth);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0A192F]">{t.calendar.title}</h1>
          <p className="text-sm text-slate-600 mt-1">{t.calendar.subtitle}</p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl">
          {(['monthly', 'weekly', 'daily', 'upcoming'] as ViewMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                mode === m
                  ? 'bg-[#0A192F] text-white'
                  : 'text-slate-600 hover:text-[#0A192F]'
              }`}
            >
              {t.calendar[m]}
            </button>
          ))}
        </div>
      </div>

      {mode === 'monthly' && (
        <div className="sk-card rounded-2xl p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-[#0A192F]">{monthLabel}</h2>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setCursorMonth(
                    new Date(cursorMonth.getFullYear(), cursorMonth.getMonth() - 1, 1),
                  )
                }
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedDate(todayIso);
                  const [y, m] = todayIso.split('-').map(Number);
                  setCursorMonth(new Date(y, (m || 1) - 1, 1));
                }}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold hover:bg-slate-50"
              >
                {t.common.today}
              </button>
              <button
                type="button"
                onClick={() =>
                  setCursorMonth(
                    new Date(cursorMonth.getFullYear(), cursorMonth.getMonth() + 1, 1),
                  )
                }
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-500 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {monthGrid.map((cell, idx) => {
              if (!cell.iso) return <div key={idx} className="h-14 sm:h-16" />;
              const count = publishedEvents.filter((e) => e.date === cell.iso).length;
              const isSelected = cell.iso === selectedDate;
              const isToday = cell.iso === todayIso;
              return (
                <button
                  key={cell.iso}
                  type="button"
                  onClick={() => setSelectedDate(cell.iso)}
                  className={`h-14 sm:h-16 rounded-xl border p-1.5 flex flex-col items-center justify-between transition-colors ${
                    isSelected
                      ? 'bg-[#0A192F] text-white border-[#0A192F]'
                      : isToday
                        ? 'bg-emerald-50 border-emerald-300 text-[#0A192F]'
                        : 'bg-[#F4F6F9]/70 border-slate-200/70 text-[#0A192F] hover:bg-slate-100'
                  }`}
                >
                  <span className="text-xs font-bold font-mono-nums">{cell.day}</span>
                  {count > 0 && (
                    <span
                      className={`text-[10px] font-semibold font-mono-nums ${
                        isSelected ? 'text-[#E5C16C]' : 'text-emerald-700'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {mode === 'daily' && (
        <div className="sk-card rounded-2xl p-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-[#0A192F] font-mono-nums">{selectedDate}</span>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>
      )}

      {/* Event List */}
      <div className="space-y-3">
        {dataLoading ? (
          <div className="sk-card rounded-2xl p-10 text-center text-sm text-slate-500">
            {t.common.loading}
          </div>
        ) : displayedEvents.length === 0 ? (
          <div className="sk-card rounded-2xl p-10 text-center">
            <CalendarDays className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-[#0A192F]">{t.calendar.emptyTitle}</h3>
            <p className="text-xs text-slate-500 mt-1">{t.calendar.emptyBody}</p>
          </div>
        ) : (
          displayedEvents.map((ev) => (
            <div
              key={ev.id}
              className="sk-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#0A192F] text-white flex flex-col items-center justify-center shrink-0">
                  <span className="text-[10px] text-emerald-300 font-mono-nums">
                    {ev.date.slice(0, 7)}
                  </span>
                  <span className="text-lg font-bold font-mono-nums leading-none mt-0.5">
                    {ev.date.slice(8, 10)}
                  </span>
                </div>
                <div>
                  <div className="text-xs font-semibold text-emerald-700">
                    {t.calendar.categories[ev.category] || ev.category}
                  </div>
                  <h3 className="text-base font-bold text-[#0A192F] mt-0.5">
                    {pickTrilingual(ev.title, language)}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    {pickTrilingual(ev.description, language)}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mt-2">
                    <span className="inline-flex items-center gap-1 font-mono-nums">
                      <Clock className="w-3.5 h-3.5" />
                      {ev.startTime} – {ev.endTime}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {pickTrilingual(ev.location, language)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {t.calendar.createdBy}: {ev.createdByName}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

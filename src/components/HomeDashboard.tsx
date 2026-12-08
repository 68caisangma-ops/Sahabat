import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock,
  MapPin,
  Megaphone,
  Wallet,
} from 'lucide-react';
import { OFFICIAL_LOGO_URL, PrayerTimesData } from '../types';
import { useApp } from '../contexts/AppContext';
import { pickTrilingual } from '../i18n/translations';
import { fetchLivePrayerTimes, getNextPrayerInfo } from '../lib/prayerApi';

export function HomeDashboard() {
  const {
    t,
    language,
    setRoute,
    settings,
    announcements,
    transactions,
    events,
    historyPeriods,
  } = useApp();

  const [prayerData, setPrayerData] = useState<PrayerTimesData | null>(null);
  const [prayerError, setPrayerError] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let active = true;
    fetchLivePrayerTimes({
      latitude: settings.latitude,
      longitude: settings.longitude,
      method: settings.prayerMethod,
      timezone: settings.timezone,
    })
      .then((data) => {
        if (active) {
          setPrayerData(data);
          setPrayerError(false);
        }
      })
      .catch(() => {
        if (active) setPrayerError(true);
      });
    return () => {
      active = false;
    };
  }, [settings.latitude, settings.longitude, settings.prayerMethod, settings.timezone]);

  useEffect(() => {
    const id = setInterval(() => setTick((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const nextPrayer = useMemo(() => {
    if (!prayerData) return null;
    void tick;
    return getNextPrayerInfo(prayerData.timings, settings.timezone);
  }, [prayerData, settings.timezone, tick]);

  const financeTotals = useMemo(() => {
    const activeTx = transactions.filter((tx) => tx.status === 'active');
    const income = activeTx
      .filter((tx) => tx.type === 'income')
      .reduce((acc, tx) => acc + tx.amount, 0);
    const expense = activeTx
      .filter((tx) => tx.type === 'expense')
      .reduce((acc, tx) => acc + tx.amount, 0);
    return { income, expense, balance: income - expense };
  }, [transactions]);

  const latestAnnouncements = useMemo(
    () => announcements.filter((a) => a.published).slice(0, 3),
    [announcements],
  );

  const todayIso = useMemo(
    () =>
      new Intl.DateTimeFormat('en-CA', {
        timeZone: settings.timezone || 'Asia/Bangkok',
      }).format(new Date()),
    [settings.timezone],
  );

  const upcomingEvents = useMemo(
    () =>
      events
        .filter((e) => e.published && e.date >= todayIso)
        .slice(0, 3),
    [events, todayIso],
  );

  const formatMoney = (val: number) =>
    new Intl.NumberFormat(language === 'th' ? 'th-TH' : 'en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(val);

  const prayerLabelMap: Record<string, string> = {
    Fajr: t.prayer.subuh,
    Sunrise: t.prayer.syuruk,
    Dhuhr: t.prayer.zohor,
    Asr: t.prayer.asar,
    Maghrib: t.prayer.maghrib,
    Isha: t.prayer.isyak,
  };

  return (
    <div className="space-y-6">
      {/* Welcome Hero Section */}
      <section className="relative rounded-3xl overflow-hidden sk-navy-card">
        <div className="grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white p-1.5 shadow-lg shrink-0">
                <img
                  src={OFFICIAL_LOGO_URL}
                  alt="SAHABAT KALUPAN Official Logo"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#E5C16C] tracking-wide">
                  {pickTrilingual(settings.locationLabel, language)}
                </p>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-1 text-balance leading-tight">
                  {t.welcomeTitle}
                </h1>
                <p className="text-sm sm:text-base text-slate-200 mt-2 max-w-xl leading-relaxed">
                  {t.welcomeSubtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setRoute('prayer')}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors inline-flex items-center gap-2"
              >
                <Clock className="w-4 h-4" />
                {t.nav.prayer}
              </button>
              <button
                type="button"
                onClick={() => setRoute('finance')}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-semibold transition-colors inline-flex items-center gap-2"
              >
                <Wallet className="w-4 h-4" />
                {t.nav.finance}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[200px] lg:min-h-full">
            <img
              src="/src/assets/images/hero_kalupan_mosque_1796736918083.jpg"
              alt="Kalupan Community Mosque and Pavilion"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/80 via-[#0A192F]/20 to-transparent lg:bg-gradient-to-r lg:from-[#0A192F] lg:via-[#0A192F]/30 lg:to-transparent" />
          </div>
        </div>
      </section>

      {/* Top 2 Dashboard Cards: A. Prayer Times & B. Community Finance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* A. Prayer Times Card */}
        <section className="sk-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 sk-icon-3d flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#0A192F]">
                    {t.home.prayerCardTitle}
                  </h2>
                  {prayerData?.hijriDate && (
                    <p className="text-xs text-slate-500">
                      {t.home.hijriDate}: {prayerData.hijriDate}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRoute('prayer')}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 whitespace-nowrap"
              >
                {t.home.viewAll}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {prayerError ? (
              <div className="p-4 rounded-xl bg-rose-50 text-rose-700 text-xs">
                {t.prayer.errorUnavailable}
              </div>
            ) : !prayerData ? (
              <div className="py-8 text-center text-sm text-slate-500">
                {t.prayer.loading}
              </div>
            ) : (
              <>
                {nextPrayer && (
                  <div className="p-4 rounded-xl bg-[#0A192F] text-white flex items-center justify-between gap-4 mb-4">
                    <div>
                      <div className="text-xs text-emerald-300">{t.home.nextPrayer}</div>
                      <div className="text-lg font-bold mt-0.5">
                        {prayerLabelMap[nextPrayer.key]} ·{' '}
                        <span className="font-mono-nums">{nextPrayer.time}</span>
                      </div>
                    </div>
                    <div className="text-end">
                      <div className="text-xs text-slate-300">{t.home.countdown}</div>
                      <div className="text-xl font-bold text-[#E5C16C] font-mono-nums">
                        {nextPrayer.countdown}
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-5 gap-2 text-center">
                  {(['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const).map((k) => {
                    const isNext = nextPrayer?.key === k;
                    return (
                      <div
                        key={k}
                        className={`p-2 rounded-xl border ${
                          isNext
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                            : 'bg-[#F4F6F9] border-slate-200/70 text-[#0A192F]'
                        }`}
                      >
                        <div className="text-[11px] font-medium text-slate-600 truncate">
                          {prayerLabelMap[k].split(' ')[0]}
                        </div>
                        <div className="text-xs sm:text-sm font-bold font-mono-nums mt-1">
                          {prayerData.timings[k]}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </section>

        {/* B. Community Finance Card */}
        <section className="sk-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 sk-icon-3d flex items-center justify-center">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#0A192F]">
                    {t.home.financeCardTitle}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {transactions.filter((x) => x.status === 'active').length} {t.finance.txId}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRoute('finance')}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 whitespace-nowrap"
              >
                {t.home.viewHistory}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#F4F6F9] border border-slate-200/80 mb-4">
              <div className="text-xs text-slate-500">{t.finance.balance}</div>
              <div className="text-2xl sm:text-3xl font-bold text-[#0A192F] font-mono-nums mt-1">
                {formatMoney(financeTotals.balance)}{' '}
                <span className="text-sm font-semibold text-slate-500">{t.common.thb}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/70">
                <div className="text-xs text-emerald-800">{t.finance.totalIncome}</div>
                <div className="text-base sm:text-lg font-bold text-emerald-700 font-mono-nums mt-1">
                  +{formatMoney(financeTotals.income)}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200/70">
                <div className="text-xs text-rose-800">{t.finance.totalExpense}</div>
                <div className="text-base sm:text-lg font-bold text-rose-700 font-mono-nums mt-1">
                  -{formatMoney(financeTotals.expense)}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* C. Latest Announcements & D. Upcoming Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* C. Latest Announcements */}
        <section className="sk-card rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0A192F] sk-icon-3d flex items-center justify-center">
                <Megaphone className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-[#0A192F]">
                {t.home.announcementsCardTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setRoute('announcements')}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 whitespace-nowrap"
            >
              {t.home.viewAll}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {latestAnnouncements.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-500">
              {t.home.noAnnouncements}
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {latestAnnouncements.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRoute('announcements')}
                  className="w-full py-3.5 first:pt-0 last:pb-0 flex items-start gap-3 text-start hover:opacity-85 transition-opacity"
                >
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={pickTrilingual(item.title, language)}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-slate-200"
                    />
                  ) : null}
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-slate-500 flex items-center gap-1.5 flex-wrap">
                      {item.pinned && (
                        <span className="font-semibold text-amber-700">
                          {t.announcements.pinnedBadge}
                        </span>
                      )}
                      {item.pinned && <span aria-hidden="true">·</span>}
                      <span>{t.announcements.categories[item.category] || item.category}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-[#0A192F] mt-0.5 line-clamp-1">
                      {pickTrilingual(item.title, language)}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">
                      {pickTrilingual(item.content, language)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* D. Upcoming Events */}
        <section className="sk-card rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 sk-icon-3d flex items-center justify-center">
                <CalendarDays className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-[#0A192F]">
                {t.home.eventsCardTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setRoute('calendar')}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 whitespace-nowrap"
            >
              {t.home.viewAll}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {upcomingEvents.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-500">
              {t.home.noEvents}
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {upcomingEvents.map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setRoute('calendar')}
                  className="w-full py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5 text-start hover:opacity-85 transition-opacity"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#0A192F] text-white flex flex-col items-center justify-center shrink-0">
                    <span className="text-[10px] text-emerald-300 font-mono-nums">
                      {ev.date.slice(5, 7)}
                    </span>
                    <span className="text-base font-bold font-mono-nums leading-none">
                      {ev.date.slice(8, 10)}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-[#0A192F] line-clamp-1">
                      {pickTrilingual(ev.title, language)}
                    </h3>
                    <div className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="font-mono-nums">
                        {ev.startTime}–{ev.endTime}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 truncate">
                        <MapPin className="w-3 h-3 shrink-0" />
                        {pickTrilingual(ev.location, language)}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* E. Patani History Preview */}
      <section className="sk-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 sk-icon-3d flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0A192F]">
                {t.home.historyCardTitle}
              </h2>
              <p className="text-xs text-slate-500">{t.history.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setRoute('history')}
            className="px-4 py-2 rounded-xl bg-[#0A192F] text-white text-xs font-semibold hover:bg-[#13294B] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            {t.home.exploreTimeline}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {historyPeriods.slice(0, 6).map((period) => (
            <button
              key={period.id}
              type="button"
              onClick={() => setRoute('history')}
              className="text-start p-4 rounded-xl bg-[#F4F6F9] hover:bg-slate-100 border border-slate-200/80 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-semibold text-emerald-700">
                  {pickTrilingual(period.eraLabel, language)}
                </div>
                <h3 className="text-sm font-bold text-[#0A192F] mt-1 line-clamp-2">
                  {pickTrilingual(period.title, language)}
                </h3>
              </div>
              <div className="text-xs text-slate-500 mt-3">
                {pickTrilingual(period.approxDate, language)}
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertCircle, Clock, Compass, RefreshCw } from 'lucide-react';
import { PrayerTimesData } from '../types';
import { useApp } from '../contexts/AppContext';
import { pickTrilingual } from '../i18n/translations';
import { fetchLivePrayerTimes, getNextPrayerInfo, PrayerKey } from '../lib/prayerApi';

export function PrayerTimesView() {
  const { t, language, settings } = useApp();
  const [data, setData] = useState<PrayerTimesData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [tick, setTick] = useState(0);

  const loadTimings = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetchLivePrayerTimes({
        latitude: settings.latitude,
        longitude: settings.longitude,
        method: settings.prayerMethod,
        timezone: settings.timezone,
      });
      setData(res);
    } catch {
      setData(null);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [settings.latitude, settings.longitude, settings.prayerMethod, settings.timezone]);

  useEffect(() => {
    loadTimings();
  }, [loadTimings]);

  useEffect(() => {
    const id = setInterval(() => setTick((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const nextPrayer = useMemo(() => {
    if (!data) return null;
    void tick;
    return getNextPrayerInfo(data.timings, settings.timezone);
  }, [data, settings.timezone, tick]);

  const rows: { key: PrayerKey; label: string }[] = [
    { key: 'Fajr', label: t.prayer.subuh },
    { key: 'Sunrise', label: t.prayer.syuruk },
    { key: 'Dhuhr', label: t.prayer.zohor },
    { key: 'Asr', label: t.prayer.asar },
    { key: 'Maghrib', label: t.prayer.maghrib },
    { key: 'Isha', label: t.prayer.isyak },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0A192F]">{t.prayer.title}</h1>
          <p className="text-sm text-slate-600 mt-1">{t.prayer.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={loadTimings}
          disabled={loading}
          className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-[#0A192F] hover:bg-slate-50 transition-colors inline-flex items-center gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {t.prayer.refresh}
        </button>
      </div>

      {error ? (
        <div className="sk-card rounded-2xl p-8 text-center">
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center mx-auto mb-3">
            <AlertCircle className="w-6 h-6" />
          </div>
          <p className="text-sm font-medium text-rose-800 max-w-md mx-auto">
            {t.prayer.errorUnavailable}
          </p>
          <button
            type="button"
            onClick={loadTimings}
            className="mt-4 px-5 py-2.5 rounded-xl bg-[#0A192F] text-white text-sm font-semibold hover:bg-[#13294B]"
          >
            {t.common.retry}
          </button>
        </div>
      ) : loading || !data ? (
        <div className="sk-card rounded-2xl p-10 text-center text-sm text-slate-500">
          {t.prayer.loading}
        </div>
      ) : (
        <>
          {/* Hero Countdown Card */}
          <div className="sk-navy-card rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <div className="text-xs font-semibold text-emerald-300">
                {t.home.hijriDate} · {data.hijriDate}
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white mt-1.5">
                {nextPrayer
                  ? rows.find((r) => r.key === nextPrayer.key)?.label
                  : t.prayer.subuh}
              </div>
              <p className="text-xs text-slate-300 mt-2">
                {pickTrilingual(settings.locationLabel, language)} · {data.timezone}
              </p>
            </div>

            <div className="md:text-end">
              <div className="text-xs text-slate-300">{t.home.countdown}</div>
              <div className="text-4xl sm:text-5xl font-bold text-[#E5C16C] font-mono-nums mt-1">
                {nextPrayer?.countdown}
              </div>
              <div className="text-sm text-emerald-200 font-mono-nums mt-1">
                {nextPrayer?.time}
              </div>
            </div>
          </div>

          {/* 6 Daily Prayer Timings Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rows.map((row) => {
              const isNext = nextPrayer?.key === row.key;
              return (
                <div
                  key={row.key}
                  className={`sk-card rounded-2xl p-5 flex items-center justify-between ${
                    isNext ? 'ring-2 ring-emerald-600 bg-emerald-50/40' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isNext
                          ? 'bg-emerald-700 text-white'
                          : 'bg-[#F4F6F9] text-[#0A192F]'
                      }`}
                    >
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#0A192F]">{row.label}</div>
                      {isNext && (
                        <div className="text-xs font-semibold text-emerald-700">
                          {t.home.nextPrayer}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-xl font-bold text-[#0A192F] font-mono-nums">
                    {data.timings[row.key]}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Configuration & Daily Information */}
          <div className="sk-card rounded-2xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="flex items-start gap-3">
              <Compass className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-slate-500">{t.prayer.location}</div>
                <div className="text-sm font-semibold text-[#0A192F] mt-0.5">
                  {pickTrilingual(settings.locationLabel, language)}
                </div>
                <div className="text-xs text-slate-500 font-mono-nums mt-0.5">
                  {settings.latitude.toFixed(4)}, {settings.longitude.toFixed(4)}
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500">{t.prayer.method}</div>
              <div className="text-sm font-semibold text-[#0A192F] mt-0.5">
                {data.methodName}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {t.prayer.timezone}: {data.timezone}
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500">{t.prayer.dailyInfoTitle}</div>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                {t.prayer.dailyInfoBody}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

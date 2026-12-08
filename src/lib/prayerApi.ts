import { PrayerTimesData } from '../types';

export const PRAYER_METHODS: { id: number; name: string }[] = [
  { id: 17, name: 'JAKIM / Regional Malay Peninsula (Method 17)' },
  { id: 11, name: 'Majlis Ugama Islam Singapura (Method 11)' },
  { id: 3, name: 'Muslim World League (Method 3)' },
  { id: 4, name: 'Umm Al-Qura University, Makkah (Method 4)' },
  { id: 5, name: 'Egyptian General Authority of Survey (Method 5)' },
];

export async function fetchLivePrayerTimes(params: {
  latitude: number;
  longitude: number;
  method: number;
  timezone: string;
}): Promise<PrayerTimesData> {
  const now = new Date();
  const bangkokDate = new Intl.DateTimeFormat('en-GB', {
    timeZone: params.timezone || 'Asia/Bangkok',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(now);
  const [dd, mm, yyyy] = bangkokDate.split('/');
  const dateParam = `${dd}-${mm}-${yyyy}`;

  const url = `https://api.aladhan.com/v1/timings/${dateParam}?latitude=${params.latitude}&longitude=${params.longitude}&method=${params.method}&timezonestring=${encodeURIComponent(params.timezone || 'Asia/Bangkok')}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(`Prayer API HTTP ${res.status}`);
    }
    const json = await res.json();
    if (json?.code !== 200 || !json?.data?.timings) {
      throw new Error('Invalid prayer times payload');
    }

    const t = json.data.timings;
    const hijri = json.data.date?.hijri;
    const greg = json.data.date?.gregorian;
    const stripTz = (val: string) => (val ? val.split(' ')[0] : '--:--');

    return {
      timings: {
        Fajr: stripTz(t.Fajr),
        Sunrise: stripTz(t.Sunrise),
        Dhuhr: stripTz(t.Dhuhr),
        Asr: stripTz(t.Asr),
        Maghrib: stripTz(t.Maghrib),
        Isha: stripTz(t.Isha),
      },
      hijriDate: hijri
        ? `${hijri.day} ${hijri.month?.en || ''} ${hijri.year} H`
        : '',
      hijriMonthAr: hijri?.month?.ar || '',
      hijriWeekdayAr: hijri?.weekday?.ar || '',
      gregorianDate: greg?.date || dateParam,
      timezone: json.data.meta?.timezone || params.timezone || 'Asia/Bangkok',
      methodName: json.data.meta?.method?.name || `Method ${params.method}`,
    };
  } finally {
    clearTimeout(timeout);
  }
}

export type PrayerKey = 'Fajr' | 'Sunrise' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha';

export function getNextPrayerInfo(
  timings: PrayerTimesData['timings'],
  timezone = 'Asia/Bangkok',
): { key: PrayerKey; time: string; countdown: string; isTomorrow: boolean } {
  const nowParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
    .format(new Date())
    .split(':')
    .map(Number);

  const nowSeconds = (nowParts[0] || 0) * 3600 + (nowParts[1] || 0) * 60 + (nowParts[2] || 0);
  const order: PrayerKey[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

  for (const key of order) {
    const [hh, mm] = timings[key].split(':').map(Number);
    if (Number.isNaN(hh) || Number.isNaN(mm)) continue;
    const targetSeconds = hh * 3600 + mm * 60;
    if (targetSeconds > nowSeconds) {
      const diff = targetSeconds - nowSeconds;
      return {
        key,
        time: timings[key],
        countdown: formatDuration(diff),
        isTomorrow: false,
      };
    }
  }

  const [fajrH, fajrM] = timings.Fajr.split(':').map(Number);
  const fajrSeconds = (fajrH || 4) * 3600 + (fajrM || 45) * 60;
  const diff = 24 * 3600 - nowSeconds + fajrSeconds;
  return {
    key: 'Fajr',
    time: timings.Fajr,
    countdown: formatDuration(diff),
    isTomorrow: true,
  };
}

function formatDuration(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

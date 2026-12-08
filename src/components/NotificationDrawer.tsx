import { Bell, BellOff, BellRing, CheckCheck, X } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { pickTrilingual } from '../i18n/translations';

interface NotificationDrawerProps {
  open: boolean;
  onClose: () => void;
}

function formatTs(ts: unknown, lang: string): string {
  if (!ts) return '';
  try {
    const date =
      typeof ts === 'object' && ts !== null && 'toDate' in ts
        ? (ts as { toDate: () => Date }).toDate()
        : new Date(ts as string | number);
    return new Intl.DateTimeFormat(lang === 'th' ? 'th-TH' : 'ms-MY', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Bangkok',
    }).format(date);
  } catch {
    return '';
  }
}

export function NotificationDrawer({ open, onClose }: NotificationDrawerProps) {
  const {
    t,
    language,
    notifications,
    readNotificationIds,
    markNotificationRead,
    markAllNotificationsRead,
    setRoute,
    pushStatus,
    enablePushNotifications,
  } = useApp();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-xs">
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-s border-slate-200"
        role="dialog"
        aria-label={t.notifications.title}
      >
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Bell className="w-5 h-5 text-emerald-700 shrink-0" />
            <h2 className="text-base font-bold text-[#0A192F]">{t.notifications.title}</h2>
          </div>
          <div className="flex items-center gap-2">
            {notifications.length > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors whitespace-nowrap"
              >
                <CheckCheck className="w-4 h-4" />
                {t.notifications.markAllRead}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.common.close}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile / Browser Push Opt-In Bar */}
        <div className="px-5 py-3 bg-[#F4F6F9] border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="text-xs text-slate-700">
            <div className="font-semibold text-[#0A192F]">{t.notifications.pushTitle}</div>
            <div className="text-slate-500 mt-0.5">
              {pushStatus === 'granted'
                ? t.notifications.pushEnabled
                : pushStatus === 'denied'
                  ? t.notifications.pushDenied
                  : pushStatus === 'unsupported'
                    ? t.notifications.pushUnsupported
                    : t.notifications.pushEnable}
            </div>
          </div>
          {pushStatus === 'default' && (
            <button
              type="button"
              onClick={enablePushNotifications}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
            >
              <BellRing className="w-3.5 h-3.5" />
              {t.notifications.pushEnable}
            </button>
          )}
          {pushStatus === 'granted' && (
            <BellRing className="w-5 h-5 text-emerald-700 shrink-0" />
          )}
          {(pushStatus === 'denied' || pushStatus === 'unsupported') && (
            <BellOff className="w-5 h-5 text-slate-400 shrink-0" />
          )}
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
          {notifications.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              {t.notifications.empty}
            </div>
          ) : (
            notifications.map((item) => {
              const isRead = readNotificationIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    markNotificationRead(item.id);
                    setRoute(item.targetRoute);
                    onClose();
                  }}
                  className={`w-full text-start px-5 py-4 hover:bg-slate-50 transition-colors block ${
                    isRead ? 'bg-white' : 'bg-emerald-50/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1">
                    <span className="font-semibold text-emerald-800">
                      {item.type === 'emergency' ? '!' : ''} {item.type.toUpperCase()}
                    </span>
                    <span className="font-mono-nums">{formatTs(item.createdAt, language)}</span>
                  </div>
                  <div className="text-sm font-semibold text-[#0A192F]">
                    {pickTrilingual(item.title, language)}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                    {pickTrilingual(item.body, language)}
                  </p>
                  {!isRead && (
                    <div className="mt-1.5 text-[11px] font-semibold text-emerald-700">
                      {t.notifications.unread}
                    </div>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

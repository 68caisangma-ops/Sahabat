import React, { useState } from 'react';
import {
  Bell,
  BookOpen,
  CalendarDays,
  Clock,
  Home,
  LogIn,
  Megaphone,
  Menu,
  Shield,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { Language, NavRoute, OFFICIAL_LOGO_URL } from '../types';
import { useApp } from '../contexts/AppContext';
import { NotificationDrawer } from './NotificationDrawer';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const {
    t,
    language,
    setLanguage,
    route,
    setRoute,
    user,
    isAdmin,
    setLoginModalOpen,
    unreadCount,
  } = useApp();

  const [notifOpen, setNotifOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);

  const currentDateText = new Intl.DateTimeFormat(
    language === 'th' ? 'th-TH' : language === 'ms' ? 'ms-MY' : 'ar-SA',
    {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'Asia/Bangkok',
    },
  ).format(new Date());

  const navItems: { id: NavRoute; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'prayer', label: t.nav.prayer, icon: Clock },
    { id: 'finance', label: t.nav.finance, icon: Wallet },
    { id: 'announcements', label: t.nav.announcements, icon: Megaphone },
    { id: 'calendar', label: t.nav.calendar, icon: CalendarDays },
    { id: 'history', label: t.nav.history, icon: BookOpen },
    { id: 'members', label: t.nav.members, icon: Users },
    ...(isAdmin ? [{ id: 'admin' as NavRoute, label: t.nav.admin, icon: Shield }] : []),
  ];

  // Primary 4 mobile bottom tabs + More button
  const mobilePrimaryTabs: NavRoute[] = ['home', 'prayer', 'finance', 'announcements'];
  const mobileSecondaryItems = navItems.filter((item) => !mobilePrimaryTabs.includes(item.id));

  const langOptions: { id: Language; label: string }[] = [
    { id: 'th', label: 'ไทย' },
    { id: 'ms', label: 'Rumi' },
    { id: 'jawi', label: 'جاوي' },
  ];

  return (
    <div className="min-h-screen bg-[#F4F6F9] sk-islamic-grid flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-30 sk-glass-bar border-b h-14 sm:h-16">
        <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-3">
          {/* Zone 1: Brand with Official Village Logo */}
          <button
            type="button"
            onClick={() => setRoute('home')}
            className="flex items-center gap-2.5 text-start min-w-0 shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-600 rounded-lg"
          >
            <img
              src={OFFICIAL_LOGO_URL}
              alt="SAHABAT KALUPAN Logo"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-contain bg-white border border-slate-200 shrink-0"
            />
            <span className="font-bold text-sm sm:text-base tracking-tight text-[#0A192F] whitespace-nowrap">
              SAHABAT KALUPAN
            </span>
          </button>

          {/* Zone 2: Current Date + Language Selector + Notification Bell + Account */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <span className="hidden lg:inline text-xs text-slate-500 whitespace-nowrap font-medium">
              {currentDateText}
            </span>

            {/* 3-Language Segmented Control */}
            <div
              className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/80"
              role="group"
              aria-label={t.common.languageLabel}
            >
              {langOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLanguage(opt.id)}
                  className={`px-2 sm:px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    language === opt.id
                      ? 'bg-[#0A192F] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0A192F]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Notification Bell */}
            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              aria-label={t.notifications.title}
              className="relative min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 end-1.5 min-w-[16px] h-4 px-1 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center font-mono-nums">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {/* Sign In / Account Button */}
            <button
              type="button"
              onClick={() => setLoginModalOpen(true)}
              className="min-h-[40px] px-2.5 sm:px-3.5 rounded-xl bg-[#0A192F] text-white text-xs font-semibold hover:bg-[#13294B] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              {user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'User'}
                  referrerPolicy="no-referrer"
                  className="w-5 h-5 rounded-full object-cover"
                />
              ) : (
                <LogIn className="w-4 h-4" />
              )}
              <span className="hidden sm:inline max-w-[110px] truncate">
                {user ? user.displayName?.split(' ')[0] || t.auth.signedInAs : t.auth.signIn}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace: Desktop Sidebar + Main Content */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex gap-6 px-3 sm:px-6 py-4 sm:py-6 pb-20 md:pb-8">
        {/* Desktop Navigation Sidebar */}
        <aside className="hidden md:flex flex-col w-60 shrink-0">
          <nav className="sk-card rounded-2xl p-3 space-y-1 sticky top-22">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRoute(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors text-start whitespace-nowrap ${
                    active
                      ? 'bg-[#0A192F] text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#0A192F]'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#C89B3C]' : 'text-slate-500'}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Active Page Viewport */}
        <main className="flex-1 min-w-0">{children}</main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 sk-glass-bar border-t h-15 grid grid-cols-5 items-center px-1"
      >
        {mobilePrimaryTabs.map((id) => {
          const item = navItems.find((n) => n.id === id);
          if (!item) return null;
          const Icon = item.icon;
          const active = route === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setRoute(item.id);
                setMoreMenuOpen(false);
              }}
              className={`flex flex-col items-center justify-center h-full min-w-[44px] transition-colors ${
                active ? 'text-emerald-700 font-semibold' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] mt-0.5 truncate max-w-[66px]">{item.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setMoreMenuOpen(true)}
          className={`flex flex-col items-center justify-center h-full min-w-[44px] transition-colors ${
            mobileSecondaryItems.some((i) => i.id === route)
              ? 'text-emerald-700 font-semibold'
              : 'text-slate-500'
          }`}
        >
          <Menu className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 truncate max-w-[66px]">{t.nav.more}</span>
        </button>
      </nav>

      {/* Mobile Additional Sections Drawer */}
      {moreMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-end">
          <div className="w-full bg-white rounded-t-3xl p-5 pb-8 shadow-2xl border-t border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold text-[#0A192F]">{t.nav.more}</span>
              <button
                type="button"
                onClick={() => setMoreMenuOpen(false)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {mobileSecondaryItems.map((item) => {
                const Icon = item.icon;
                const active = route === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setRoute(item.id);
                      setMoreMenuOpen(false);
                    }}
                    className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-sm font-medium text-start ${
                      active
                        ? 'bg-[#0A192F] text-white border-[#0A192F]'
                        : 'bg-[#F4F6F9] text-[#0A192F] border-slate-200'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <NotificationDrawer open={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  );
}

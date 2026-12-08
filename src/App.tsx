import { AppProvider, useApp } from './contexts/AppContext';
import { AnnouncementsView } from './components/AnnouncementsView';
import { AppShell } from './components/AppShell';
import { CalendarView } from './components/CalendarView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FinanceView } from './components/FinanceView';
import { HomeDashboard } from './components/HomeDashboard';
import { LoginModal } from './components/LoginModal';
import { MembersView } from './components/MembersView';
import { PataniHistoryView } from './components/PataniHistoryView';
import { PrayerTimesView } from './components/PrayerTimesView';
import { SplashScreen } from './components/SplashScreen';
import { AdminDashboard } from './components/admin/AdminDashboard';

function ActiveRouteView() {
  const { route } = useApp();

  switch (route) {
    case 'home':
      return <HomeDashboard />;
    case 'prayer':
      return <PrayerTimesView />;
    case 'finance':
      return <FinanceView />;
    case 'history':
      return <PataniHistoryView />;
    case 'announcements':
      return <AnnouncementsView />;
    case 'calendar':
      return <CalendarView />;
    case 'members':
      return <MembersView />;
    case 'admin':
      return <AdminDashboard />;
    default:
      return <HomeDashboard />;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <SplashScreen />
        <AppShell>
          <ActiveRouteView />
        </AppShell>
        <LoginModal />
      </AppProvider>
    </ErrorBoundary>
  );
}

import { useEffect, useState } from 'react';
import { OFFICIAL_LOGO_URL } from '../types';
import { useApp } from '../contexts/AppContext';

export function SplashScreen() {
  const { t } = useApp();
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 550);
    const hideTimer = setTimeout(() => setVisible(false), 850);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A192F] text-white transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center text-center px-6">
        <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white p-1.5 shadow-2xl mb-5 ring-2 ring-[#C89B3C]/60">
          <img
            src={OFFICIAL_LOGO_URL}
            alt="SAHABAT KALUPAN Official Logo"
            className="w-full h-full object-contain rounded-full"
          />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          SAHABAT KALUPAN
        </h1>
        <p className="mt-2 text-sm text-emerald-200 max-w-sm">
          {t.welcomeSubtitle}
        </p>
      </div>
    </div>
  );
}

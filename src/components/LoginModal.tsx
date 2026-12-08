import { ShieldCheck, X } from 'lucide-react';
import { OFFICIAL_LOGO_URL } from '../types';
import { useApp } from '../contexts/AppContext';

export function LoginModal() {
  const {
    t,
    loginModalOpen,
    setLoginModalOpen,
    signInWithGoogle,
    authError,
    user,
    role,
    logout,
  } = useApp();

  if (!loginModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-xs">
      <div
        className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative"
        role="dialog"
        aria-label={t.auth.adminLoginTitle}
      >
        <button
          type="button"
          onClick={() => setLoginModalOpen(false)}
          aria-label={t.common.close}
          className="absolute top-4 end-4 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center">
          <img
            src={OFFICIAL_LOGO_URL}
            alt="SAHABAT KALUPAN Official Logo"
            className="w-20 h-20 object-contain rounded-full border border-slate-200 p-1 bg-white shadow-md mb-4"
          />
          <h2 className="text-xl font-bold text-[#0A192F]">{t.auth.adminLoginTitle}</h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            {t.auth.adminLoginDesc}
          </p>
        </div>

        {user ? (
          <div className="mt-6 space-y-4">
            <div className="p-4 rounded-xl bg-[#F4F6F9] border border-slate-200 text-sm">
              <div className="text-xs text-slate-500">{t.auth.signedInAs}</div>
              <div className="font-semibold text-[#0A192F] mt-0.5">{user.displayName || user.email}</div>
              <div className="text-xs text-slate-500 mt-0.5">{user.email}</div>
              <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="w-4 h-4" />
                {role === 'super_admin'
                  ? t.auth.superAdminBadge
                  : role === 'admin'
                    ? t.auth.adminBadge
                    : t.auth.memberBadge}
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                await logout();
                setLoginModalOpen(false);
              }}
              className="w-full py-3 px-4 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              {t.auth.signOut}
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {authError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                {authError}
              </div>
            )}

            <button
              type="button"
              onClick={signInWithGoogle}
              className="w-full py-3 px-4 rounded-xl bg-[#0A192F] text-white text-sm font-semibold hover:bg-[#13294B] transition-colors flex items-center justify-center gap-3 shadow-sm"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#EA4335"
                  d="M12 10.2v3.9h5.4c-.2 1.2-1.4 3.6-5.4 3.6-3.2 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.1 14.6 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12s4.4 9.8 9.8 9.8c5.7 0 9.4-4 9.4-9.6 0-.6-.1-1.1-.2-1.6H12z"
                />
              </svg>
              {t.auth.continueGoogle}
            </button>

            <div className="text-xs text-slate-500 text-center leading-relaxed pt-1">
              {t.auth.superAdminSetupHint}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

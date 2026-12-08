import { useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Eye,
  FileText,
  Search,
  Wallet,
  X,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { pickTrilingual } from '../i18n/translations';

export function FinanceView() {
  const { t, language, transactions, dataLoading } = useApp();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'income' | 'expense'>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const [showVoided, setShowVoided] = useState(false);
  const [receiptModalUrl, setReceiptModalUrl] = useState<string | null>(null);

  const nowBangkok = useMemo(() => {
    const iso = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok' }).format(new Date());
    return { monthPrefix: iso.slice(0, 7), yearPrefix: iso.slice(0, 4) };
  }, []);

  const summary = useMemo(() => {
    const active = transactions.filter((tx) => tx.status === 'active');
    const sum = (list: typeof active, kind: 'income' | 'expense') =>
      list.filter((x) => x.type === kind).reduce((acc, x) => acc + x.amount, 0);

    const totalIncome = sum(active, 'income');
    const totalExpense = sum(active, 'expense');

    const monthlyList = active.filter((x) => x.date.startsWith(nowBangkok.monthPrefix));
    const yearlyList = active.filter((x) => x.date.startsWith(nowBangkok.yearPrefix));

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      monthlyIncome: sum(monthlyList, 'income'),
      monthlyExpense: sum(monthlyList, 'expense'),
      yearlyIncome: sum(yearlyList, 'income'),
      yearlyExpense: sum(yearlyList, 'expense'),
    };
  }, [transactions, nowBangkok]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return transactions.filter((tx) => {
      if (!showVoided && tx.status === 'voided') return false;
      if (typeFilter !== 'all' && tx.type !== typeFilter) return false;
      if (categoryFilter !== 'all' && tx.category !== categoryFilter) return false;
      if (dateFilter && !tx.date.startsWith(dateFilter)) return false;
      if (!q) return true;
      const desc = `${tx.description.th} ${tx.description.ms} ${tx.description.jawi}`.toLowerCase();
      return (
        tx.txCode.toLowerCase().includes(q) ||
        desc.includes(q) ||
        tx.recordedByName.toLowerCase().includes(q)
      );
    });
  }, [transactions, showVoided, typeFilter, categoryFilter, dateFilter, search]);

  const fmt = (num: number) =>
    new Intl.NumberFormat(language === 'th' ? 'th-TH' : 'en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0A192F]">{t.finance.title}</h1>
        <p className="text-sm text-slate-600 mt-1">{t.finance.subtitle}</p>
      </div>

      {/* Primary KPI Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="sk-navy-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>{t.finance.balance}</span>
            <Wallet className="w-4 h-4 text-[#E5C16C]" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono-nums mt-2 text-white">
            {fmt(summary.balance)} <span className="text-xs font-normal text-slate-300">{t.common.thb}</span>
          </div>
        </div>

        <div className="sk-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{t.finance.totalIncome}</span>
            <ArrowDownLeft className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="text-2xl font-bold font-mono-nums mt-2 text-emerald-700">
            +{fmt(summary.totalIncome)} <span className="text-xs font-normal text-slate-500">{t.common.thb}</span>
          </div>
        </div>

        <div className="sk-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{t.finance.totalExpense}</span>
            <ArrowUpRight className="w-4 h-4 text-rose-700" />
          </div>
          <div className="text-2xl font-bold font-mono-nums mt-2 text-rose-700">
            -{fmt(summary.totalExpense)} <span className="text-xs font-normal text-slate-500">{t.common.thb}</span>
          </div>
        </div>
      </div>

      {/* Monthly & Yearly Summaries */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="sk-card rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-500">
              {t.finance.monthlySummary} ({nowBangkok.monthPrefix})
            </div>
            <div className="text-sm font-semibold text-emerald-700 font-mono-nums mt-1">
              +{fmt(summary.monthlyIncome)} {t.common.thb}
            </div>
          </div>
          <div className="text-end">
            <div className="text-xs text-slate-500">{t.finance.expense}</div>
            <div className="text-sm font-semibold text-rose-700 font-mono-nums mt-1">
              -{fmt(summary.monthlyExpense)} {t.common.thb}
            </div>
          </div>
        </div>

        <div className="sk-card rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-500">
              {t.finance.yearlySummary} ({nowBangkok.yearPrefix})
            </div>
            <div className="text-sm font-semibold text-emerald-700 font-mono-nums mt-1">
              +{fmt(summary.yearlyIncome)} {t.common.thb}
            </div>
          </div>
          <div className="text-end">
            <div className="text-xs text-slate-500">{t.finance.expense}</div>
            <div className="text-sm font-semibold text-rose-700 font-mono-nums mt-1">
              -{fmt(summary.yearlyExpense)} {t.common.thb}
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="sk-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.finance.searchPlaceholder}
              className="w-full ps-9 pe-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as 'all' | 'income' | 'expense')}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-emerald-600"
          >
            <option value="all">{t.finance.allTypes}</option>
            <option value="income">{t.finance.income}</option>
            <option value="expense">{t.finance.expense}</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-emerald-600"
          >
            <option value="all">{t.finance.allCategories}</option>
            {Object.entries(t.finance.categories).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>

          <input
            type="month"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-emerald-600"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>{t.finance.formulaNote}</span>
          <label className="inline-flex items-center gap-2 cursor-pointer select-none text-slate-700">
            <input
              type="checkbox"
              checked={showVoided}
              onChange={(e) => setShowVoided(e.target.checked)}
              className="rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
            />
            {t.finance.showVoided}
          </label>
        </div>
      </div>

      {/* Ledger Table / Mobile Cards */}
      <div className="sk-card rounded-2xl overflow-hidden">
        {dataLoading ? (
          <div className="p-10 text-center text-sm text-slate-500">{t.common.loading}</div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center">
            <FileText className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-[#0A192F]">{t.finance.emptyTitle}</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              {t.finance.emptyBody}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F4F6F9] text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4 text-start whitespace-nowrap">{t.finance.txId}</th>
                  <th className="py-3 px-4 text-start whitespace-nowrap">{t.finance.date}</th>
                  <th className="py-3 px-4 text-start">{t.finance.description}</th>
                  <th className="py-3 px-4 text-start whitespace-nowrap">{t.finance.category}</th>
                  <th className="py-3 px-4 text-end whitespace-nowrap">{t.finance.amount}</th>
                  <th className="py-3 px-4 text-start whitespace-nowrap">{t.finance.recordedBy}</th>
                  <th className="py-3 px-4 text-center whitespace-nowrap">{t.finance.receipt}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((tx) => {
                  const voided = tx.status === 'voided';
                  return (
                    <tr
                      key={tx.id}
                      className={`hover:bg-slate-50/80 transition-colors ${
                        voided ? 'opacity-60 bg-slate-50' : ''
                      }`}
                    >
                      <td className="py-3.5 px-4 font-mono-nums text-xs font-semibold text-[#0A192F] whitespace-nowrap">
                        {tx.txCode}
                      </td>
                      <td className="py-3.5 px-4 font-mono-nums text-xs text-slate-600 whitespace-nowrap">
                        {tx.date}
                      </td>
                      <td className="py-3.5 px-4 min-w-[220px]">
                        <div className={`font-medium text-[#0A192F] ${voided ? 'line-through' : ''}`}>
                          {pickTrilingual(tx.description, language)}
                        </div>
                        {voided && (
                          <div className="text-xs text-rose-700 mt-0.5">
                            {t.finance.voidedBadge}
                            {tx.voidReason ? ` · ${tx.voidReason}` : ''}
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                        {t.finance.categories[tx.category] || tx.category}
                      </td>
                      <td
                        className={`py-3.5 px-4 text-end font-mono-nums font-bold whitespace-nowrap ${
                          voided
                            ? 'text-slate-400 line-through'
                            : tx.type === 'income'
                              ? 'text-emerald-700'
                              : 'text-rose-700'
                        }`}
                      >
                        {tx.type === 'income' ? '+' : '-'}
                        {fmt(tx.amount)}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                        {tx.recordedByName}
                      </td>
                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        {tx.receiptUrl ? (
                          <button
                            type="button"
                            onClick={() => setReceiptModalUrl(tx.receiptUrl || null)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            {t.finance.viewReceipt}
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Receipt Preview Modal */}
      {receiptModalUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-3">
              <h3 className="text-sm font-bold text-[#0A192F]">{t.finance.receipt}</h3>
              <button
                type="button"
                onClick={() => setReceiptModalUrl(null)}
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-auto flex items-center justify-center bg-slate-50 rounded-xl p-2">
              <img
                src={receiptModalUrl}
                alt="Transaction Receipt"
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[70vh] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

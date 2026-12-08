import { TrilingualText } from '../../types';
import { useApp } from '../../contexts/AppContext';

interface TrilingualInputsProps {
  label: string;
  value: TrilingualText;
  onChange: (next: TrilingualText) => void;
  multiline?: boolean;
  required?: boolean;
  maxLength?: number;
}

export function TrilingualInputs({
  label,
  value,
  onChange,
  multiline = false,
  required = false,
  maxLength = 3000,
}: TrilingualInputsProps) {
  const { t } = useApp();

  const InputTag = multiline ? 'textarea' : 'input';

  return (
    <div className="p-4 rounded-xl bg-[#F4F6F9] border border-slate-200/80 space-y-3">
      <div className="text-xs font-bold text-[#0A192F]">{label}</div>
      <div className="grid grid-cols-1 gap-2.5">
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            {t.admin.thLabel}
          </label>
          <InputTag
            {...(multiline ? { rows: 3 } : { type: 'text' })}
            required={required}
            maxLength={maxLength}
            value={value.th}
            onChange={(e) => onChange({ ...value, th: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:border-emerald-600"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            {t.admin.msLabel}
          </label>
          <InputTag
            {...(multiline ? { rows: 3 } : { type: 'text' })}
            required={required}
            maxLength={maxLength}
            value={value.ms}
            onChange={(e) => onChange({ ...value, ms: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:border-emerald-600"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            {t.admin.jawiLabel}
          </label>
          <InputTag
            {...(multiline ? { rows: 3 } : { type: 'text' })}
            dir="rtl"
            maxLength={maxLength}
            value={value.jawi}
            onChange={(e) => onChange({ ...value, jawi: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm font-jawi focus:outline-none focus:border-emerald-600"
          />
        </div>
      </div>
    </div>
  );
}

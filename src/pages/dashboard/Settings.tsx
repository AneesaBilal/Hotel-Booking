import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useLang } from '../../contexts/LangContext';
import { useCurrency } from '../../contexts/CurrencyContext';

export default function Settings() {
  const { lang, setLang } = useLang();
  const { currency, setCurrency } = useCurrency();
  const reset = async () => {
    if (!confirm('Reset all demo data? This will clear your local demo state.')) return;
    const { clearAll } = await import('../../lib/db');
    await clearAll();
    localStorage.clear();
    location.reload();
  };
  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-bold">Settings</h1>
      <Card className="p-6 max-w-xl space-y-4">
        <div>
          <label className="text-sm font-medium">Language</label>
          <select value={lang} onChange={e => setLang(e.target.value)} className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2">
            <option value="en">English</option>
            <option value="ar">العربية</option>
            <option value="ur">اردو</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">Currency</label>
          <select value={currency} onChange={e => setCurrency(e.target.value as any)} className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2">
            <option value="USD">USD — US Dollar</option>
            <option value="EUR">EUR — Euro</option>
            <option value="GBP">GBP — British Pound</option>
            <option value="PKR">PKR — Pakistani Rupee</option>
            <option value="AED">AED — UAE Dirham</option>
          </select>
        </div>
        <div className="pt-4 border-t border-slate-100">
          <div className="text-sm font-medium mb-1">Demo data</div>
          <p className="text-sm text-slate-600 mb-3">Clear all local demo data and reload the seed dataset.</p>
          <Button variant="danger" onClick={reset}>Reset demo data</Button>
        </div>
      </Card>
    </div>
  );
}

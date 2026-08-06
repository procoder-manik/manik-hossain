import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { toast } from 'sonner';
import { Save } from 'lucide-react';

const TABS = ['General', 'Appearance', 'SEO', 'Social Links'];

export default function SettingsPage() {
  const [tab, setTab] = useState('General');
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => { api.get('/api/settings').then((r) => setSettings(r.data.data)).catch(() => setSettings({})); }, []);

  const set = (k, v) => setSettings((s) => ({ ...s, [k]: v }));
  const setNested = (group, k, v) => setSettings((s) => ({ ...s, [group]: { ...(s[group] || {}), [k]: v } }));

  const handleSave = async () => {
    setSaving(true);
    try { await api.put('/api/settings', settings); toast.success('Settings saved'); }
    catch (err) { toast.error(err.response?.data?.message || 'Save failed'); }
    setSaving(false);
  };

  if (!settings) return <div className="py-20 text-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-purple-500 border-t-transparent mx-auto" /></div>;

  const input = (label, value, onChange, type = 'text') => (
    <div><label className="block text-sm font-medium mb-1">{label}</label><input type={type} value={value || ''} onChange={(e) => onChange(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
  );

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Settings</h1>

      <div className="flex gap-1 mb-6 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
        {TABS.map((t) => <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${tab === t ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}>{t}</button>)}
      </div>

      <div className="space-y-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
        {tab === 'General' && (<>
          {input('Site Title', settings.siteTitle, (v) => set('siteTitle', v))}
          {input('Tagline', settings.tagline, (v) => set('tagline', v))}
          <div><label className="block text-sm font-medium mb-1">Description</label><textarea rows={3} value={settings.description || ''} onChange={(e) => set('description', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
          <div className="border-t border-gray-200 dark:border-gray-800 pt-4 mt-4">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Contact Info</h3>
            <div className="space-y-3">
              {input('Contact Email', settings.contactInfo?.email, (v) => setNested('contactInfo', 'email', v))}
              {input('Phone', settings.contactInfo?.phone, (v) => setNested('contactInfo', 'phone', v))}
              {input('Address', settings.contactInfo?.address, (v) => setNested('contactInfo', 'address', v))}
            </div>
          </div>
        </>)}

        {tab === 'Appearance' && (<>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium mb-1">Primary Color</label><div className="flex gap-2"><input type="color" value={settings.primaryColor || '#6d28d9'} onChange={(e) => set('primaryColor', e.target.value)} className="h-10 w-14 rounded cursor-pointer" /><input value={settings.primaryColor || ''} onChange={(e) => set('primaryColor', e.target.value)} className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm font-mono" /></div></div>
            <div><label className="block text-sm font-medium mb-1">Secondary Color</label><div className="flex gap-2"><input type="color" value={settings.secondaryColor || '#0ea5e9'} onChange={(e) => set('secondaryColor', e.target.value)} className="h-10 w-14 rounded cursor-pointer" /><input value={settings.secondaryColor || ''} onChange={(e) => set('secondaryColor', e.target.value)} className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm font-mono" /></div></div>
          </div>
          <div><label className="block text-sm font-medium mb-1">Font Family</label><select value={settings.font || 'Inter'} onChange={(e) => set('font', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm"><option>Inter</option><option>Poppins</option><option>Outfit</option><option>System</option></select></div>
        </>)}

        {tab === 'SEO' && (<>
          {input('Google Analytics ID', settings.googleAnalyticsId, (v) => set('googleAnalyticsId', v))}
          {input('Search Console Verification', settings.googleSearchConsoleId, (v) => set('googleSearchConsoleId', v))}
          <div><label className="block text-sm font-medium mb-1">Global Keywords (comma-separated)</label><input value={(settings.keywords || []).join(', ')} onChange={(e) => set('keywords', e.target.value.split(',').map((s) => s.trim()).filter(Boolean))} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
        </>)}

        {tab === 'Social Links' && (<>
          {Object.entries({ twitter: 'Twitter', linkedin: 'LinkedIn', github: 'GitHub', instagram: 'Instagram', facebook: 'Facebook', youtube: 'YouTube' }).map(([k, label]) => (
            <div key={k}>{input(`${label} URL`, settings.socialLinks?.[k], (v) => setNested('socialLinks', k, v))}</div>
          ))}
        </>)}
      </div>

      <button onClick={handleSave} disabled={saving} className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-purple-600 text-white text-sm font-medium hover:bg-purple-700 disabled:opacity-50"><Save className="h-4 w-4" /> {saving ? 'Saving…' : 'Save Settings'}</button>
    </div>
  );
}

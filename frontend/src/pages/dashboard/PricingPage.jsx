import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { toast } from 'sonner';
import { Save } from 'lucide-react';

/**
 * Admin page to bulk-update service pricing tiers.
 * Loads all services, lets you edit tier prices inline, then PUTs them.
 */
export default function PricingPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try { const { data } = await api.get('/api/services'); setServices(data.data); } catch { /* */ }
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const updateTier = (svcIdx, tierIdx, field, value) => {
    setServices((prev) => prev.map((s, si) => si === svcIdx ? { ...s, tiers: s.tiers.map((t, ti) => ti === tierIdx ? { ...t, [field]: value } : t) } : s));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put('/api/pricing', { services: services.map((s) => ({ id: s._id, tiers: s.tiers })) });
      toast.success('Pricing saved');
    } catch (err) { toast.error(err.response?.data?.message || 'Save failed'); }
    setSaving(false);
  };

  if (loading) return <div className="py-20 text-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-purple-500 border-t-transparent mx-auto" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Pricing Management</h1>
        <button onClick={handleSave} disabled={saving} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 text-white text-sm font-medium hover:bg-purple-700 disabled:opacity-50"><Save className="h-4 w-4" /> {saving ? 'Saving…' : 'Save All'}</button>
      </div>

      <div className="space-y-8">
        {services.map((svc, si) => (
          <div key={svc._id} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5">
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-4">{svc.name} <span className="text-xs text-gray-400 font-normal ml-2">{svc.category}</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {svc.tiers.map((tier, ti) => (
                <div key={tier._id || ti} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-3">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{tier.name}</p>
                  <div>
                    <label className="block text-xs font-medium mb-0.5">Price ($)</label>
                    <input type="number" value={tier.price} onChange={(e) => updateTier(si, ti, 'price', Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-0.5">Timeline</label>
                    <input value={tier.timeline || ''} onChange={(e) => updateTier(si, ti, 'timeline', e.target.value)} className="w-full px-2 py-1.5 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" />
                  </div>
                  <p className="text-xs text-gray-400">{tier.features?.length || 0} features</p>
                </div>
              ))}
            </div>
          </div>
        ))}
        {services.length === 0 && <p className="text-center text-gray-500">No services found.</p>}
      </div>
    </div>
  );
}

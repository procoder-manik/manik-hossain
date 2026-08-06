import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { toast } from 'sonner';
import { Save, Trash2, Plus, X } from 'lucide-react';

const CATEGORIES = ['WordPress Development','Shopify Development','Custom Development','Wix / Squarespace','Additional Services','Other'];

export default function ServiceFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id) && id !== 'new';
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', category: 'WordPress Development', description: '', longDescription: '', relatedCMS: '', status: 'active', tiers: [],
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) api.get(`/api/services/${id}`).then((r) => {
      const s = r.data.data;
      setForm({ name: s.name, category: s.category, description: s.description || '', longDescription: s.longDescription || '', relatedCMS: s.relatedCMS || '', status: s.status, tiers: s.tiers || [] });
    });
  }, [id]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const addTier = () => setForm((f) => ({ ...f, tiers: [...f.tiers, { name: '', price: 0, currency: 'USD', timeline: '', features: [], deliverables: [], description: '' }] }));
  const removeTier = (i) => setForm((f) => ({ ...f, tiers: f.tiers.filter((_, idx) => idx !== i) }));
  const updateTier = (i, k, v) => setForm((f) => ({ ...f, tiers: f.tiers.map((t, idx) => idx === i ? { ...t, [k]: v } : t) }));

  const handleSave = async () => {
    setSaving(true);
    try {
      if (isEdit) await api.put(`/api/services/${id}`, form);
      else await api.post('/api/services', form);
      toast.success(isEdit ? 'Service updated' : 'Service created');
      navigate('/dashboard/services');
    } catch (err) { toast.error(err.response?.data?.message || 'Save failed'); }
    setSaving(false);
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this service?')) return;
    await api.delete(`/api/services/${id}`); toast.success('Deleted'); navigate('/dashboard/services');
  };

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{isEdit ? 'Edit Service' : 'New Service'}</h1>
        {isEdit && <button onClick={handleDelete} className="p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/30"><Trash2 className="h-5 w-5 text-red-500" /></button>}
      </div>

      <div className="space-y-5 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
        <div><label className="block text-sm font-medium mb-1">Service Name *</label><input value={form.name} onChange={(e) => set('name', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-1">Category</label><select value={form.category} onChange={(e) => set('category', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm">{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div><label className="block text-sm font-medium mb-1">Related CMS</label><input value={form.relatedCMS} onChange={(e) => set('relatedCMS', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
        </div>
        <div><label className="block text-sm font-medium mb-1">Short Description</label><textarea rows={2} value={form.description} onChange={(e) => set('description', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
        <div><label className="block text-sm font-medium mb-1">Long Description (HTML)</label><textarea rows={4} value={form.longDescription} onChange={(e) => set('longDescription', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm font-mono" /></div>

        <div className="flex items-center gap-4">
          <label className="block text-sm font-medium">Status:</label>
          <select value={form.status} onChange={(e) => set('status', e.target.value)} className="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm"><option value="active">Active</option><option value="inactive">Inactive</option></select>
        </div>

        {/* Pricing Tiers */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Pricing Tiers</h3>
            <button type="button" onClick={addTier} className="inline-flex items-center gap-1 text-xs text-purple-600 dark:text-purple-400 hover:underline"><Plus className="h-3.5 w-3.5" /> Add tier</button>
          </div>
          {form.tiers.map((tier, i) => (
            <div key={i} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 mb-3 space-y-3 relative">
              <button type="button" onClick={() => removeTier(i)} className="absolute top-2 right-2 p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/30"><X className="h-4 w-4 text-red-500" /></button>
              <div className="grid grid-cols-3 gap-3">
                <div><label className="block text-xs font-medium mb-0.5">Tier Name</label><input value={tier.name} onChange={(e) => updateTier(i, 'name', e.target.value)} className="w-full px-2 py-1.5 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
                <div><label className="block text-xs font-medium mb-0.5">Price ($)</label><input type="number" value={tier.price} onChange={(e) => updateTier(i, 'price', Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
                <div><label className="block text-xs font-medium mb-0.5">Timeline</label><input value={tier.timeline} onChange={(e) => updateTier(i, 'timeline', e.target.value)} className="w-full px-2 py-1.5 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
              </div>
              <div><label className="block text-xs font-medium mb-0.5">Features (one per line)</label><textarea rows={3} value={(tier.features || []).join('\n')} onChange={(e) => updateTier(i, 'features', e.target.value.split('\n').filter(Boolean))} className="w-full px-2 py-1.5 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
              <div><label className="block text-xs font-medium mb-0.5">Deliverables (one per line)</label><textarea rows={2} value={(tier.deliverables || []).join('\n')} onChange={(e) => updateTier(i, 'deliverables', e.target.value.split('\n').filter(Boolean))} className="w-full px-2 py-1.5 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button onClick={handleSave} disabled={saving} className="px-4 py-2 rounded-lg bg-purple-600 text-white text-sm font-medium hover:bg-purple-700 disabled:opacity-50 inline-flex items-center gap-2"><Save className="h-4 w-4" /> {saving ? 'Saving…' : 'Save Service'}</button>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { toast } from 'sonner';
import { Save, Trash2 } from 'lucide-react';
import RichTextEditor from '../../components/Dashboard/RichTextEditor.jsx';

export default function PageFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id) && id !== 'new';
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', slug: '', content: '', metaTitle: '', metaDescription: '', template: 'blank', status: 'draft', featuredImage: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => { if (isEdit) api.get(`/api/pages/${id}`).then((r) => { const p = r.data.data; setForm({ title: p.title, slug: p.slug, content: p.content || '', metaTitle: p.metaTitle || '', metaDescription: p.metaDescription || '', template: p.template || 'blank', status: p.status, featuredImage: p.featuredImage || '' }); }); }, [id]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSave = async (statusOverride) => {
    setSaving(true);
    try {
      const body = { ...form, status: statusOverride || form.status };
      if (isEdit) await api.put(`/api/pages/${id}`, body); else await api.post('/api/pages', body);
      toast.success(isEdit ? 'Page updated' : 'Page created');
      navigate('/dashboard/pages');
    } catch (err) { toast.error(err.response?.data?.message || 'Save failed'); }
    setSaving(false);
  };

  const handleDelete = async () => { if (!window.confirm('Delete this page?')) return; await api.delete(`/api/pages/${id}`); toast.success('Deleted'); navigate('/dashboard/pages'); };

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{isEdit ? 'Edit Page' : 'New Page'}</h1>
        {isEdit && <button onClick={handleDelete} className="p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/30"><Trash2 className="h-5 w-5 text-red-500" /></button>}
      </div>
      <div className="space-y-5 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-1">Title *</label><input value={form.title} onChange={(e) => set('title', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
          <div><label className="block text-sm font-medium mb-1">Slug</label><input value={form.slug} onChange={(e) => set('slug', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm font-mono" /></div>
        </div>
        <div><label className="block text-sm font-medium mb-1">Content</label><RichTextEditor value={form.content} onChange={(v) => set('content', v)} /></div>
        <div><label className="block text-sm font-medium mb-1">Featured Image URL</label><input value={form.featuredImage} onChange={(e) => set('featuredImage', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
        <div><label className="block text-sm font-medium mb-1">Meta Title (SEO, max 60)</label><input value={form.metaTitle} onChange={(e) => set('metaTitle', e.target.value)} maxLength={60} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /><p className="text-xs text-gray-400 mt-0.5">{form.metaTitle.length}/60</p></div>
        <div><label className="block text-sm font-medium mb-1">Meta Description (SEO, max 160)</label><textarea rows={2} value={form.metaDescription} onChange={(e) => set('metaDescription', e.target.value)} maxLength={160} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /><p className="text-xs text-gray-400 mt-0.5">{form.metaDescription.length}/160</p></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-1">Template</label><select value={form.template} onChange={(e) => set('template', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm"><option value="blank">Blank</option><option value="service">Service</option><option value="about">About</option><option value="contact">Contact</option><option value="home">Home</option></select></div>
          <div><label className="block text-sm font-medium mb-1">Status</label><select value={form.status} onChange={(e) => set('status', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm"><option value="draft">Draft</option><option value="published">Published</option><option value="scheduled">Scheduled</option></select></div>
        </div>
      </div>
      <div className="flex gap-3 mt-6">
        <button onClick={() => handleSave('draft')} disabled={saving} className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50">Save as Draft</button>
        <button onClick={() => handleSave('published')} disabled={saving} className="px-4 py-2 rounded-lg bg-purple-600 text-white text-sm font-medium hover:bg-purple-700 disabled:opacity-50 inline-flex items-center gap-2"><Save className="h-4 w-4" /> {saving ? 'Saving…' : 'Publish'}</button>
      </div>
    </div>
  );
}

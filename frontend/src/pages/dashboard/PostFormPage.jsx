import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { toast } from 'sonner';
import { Save, Trash2, X } from 'lucide-react';
import RichTextEditor from '../../components/Dashboard/RichTextEditor.jsx';

export default function PostFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id) && id !== 'new';
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', slug: '', content: '', excerpt: '', featuredImage: '', category: '', tags: [], metaTitle: '', metaDescription: '', status: 'draft' });
  const [tagInput, setTagInput] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => { if (isEdit) api.get(`/api/posts/${id}`).then((r) => { const p = r.data.data; setForm({ title: p.title, slug: p.slug, content: p.content || '', excerpt: p.excerpt || '', featuredImage: p.featuredImage || '', category: p.category || '', tags: p.tags || [], metaTitle: p.metaTitle || '', metaDescription: p.metaDescription || '', status: p.status }); }); }, [id]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const addTag = () => { if (tagInput.trim() && !form.tags.includes(tagInput.trim())) { set('tags', [...form.tags, tagInput.trim()]); setTagInput(''); } };
  const removeTag = (t) => set('tags', form.tags.filter((x) => x !== t));

  const handleSave = async (statusOverride) => {
    setSaving(true);
    try {
      const body = { ...form, status: statusOverride || form.status };
      if (isEdit) await api.put(`/api/posts/${id}`, body); else await api.post('/api/posts', body);
      toast.success(isEdit ? 'Post updated' : 'Post created');
      navigate('/dashboard/posts');
    } catch (err) { toast.error(err.response?.data?.message || 'Save failed'); }
    setSaving(false);
  };

  const handleDelete = async () => { if (!window.confirm('Delete this post?')) return; await api.delete(`/api/posts/${id}`); toast.success('Deleted'); navigate('/dashboard/posts'); };

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{isEdit ? 'Edit Post' : 'New Post'}</h1>
        {isEdit && <button onClick={handleDelete} className="p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/30"><Trash2 className="h-5 w-5 text-red-500" /></button>}
      </div>
      <div className="space-y-5 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
        <div><label className="block text-sm font-medium mb-1">Title *</label><input value={form.title} onChange={(e) => set('title', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-1">Slug</label><input value={form.slug} onChange={(e) => set('slug', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm font-mono" /></div>
          <div><label className="block text-sm font-medium mb-1">Category</label><input value={form.category} onChange={(e) => set('category', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
        </div>
        <div><label className="block text-sm font-medium mb-1">Featured Image URL</label><input value={form.featuredImage} onChange={(e) => set('featuredImage', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
        <div><label className="block text-sm font-medium mb-1">Excerpt</label><textarea rows={2} value={form.excerpt} onChange={(e) => set('excerpt', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
        <div><label className="block text-sm font-medium mb-1">Content</label><RichTextEditor value={form.content} onChange={(v) => set('content', v)} /></div>
        <div>
          <label className="block text-sm font-medium mb-1">Tags</label>
          <div className="flex gap-2 mb-2">
            <input value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }} className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" placeholder="Add tag + Enter" />
            <button type="button" onClick={addTag} className="px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-sm">Add</button>
          </div>
          <div className="flex flex-wrap gap-1">{form.tags.map((t) => <span key={t} className="text-xs px-2 py-0.5 rounded bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300 flex items-center gap-1">{t}<button onClick={() => removeTag(t)}><X className="h-3 w-3" /></button></span>)}</div>
        </div>
        <div><label className="block text-sm font-medium mb-1">Meta Title (SEO, max 60)</label><input value={form.metaTitle} onChange={(e) => set('metaTitle', e.target.value)} maxLength={60} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /><p className="text-xs text-gray-400 mt-0.5">{form.metaTitle.length}/60</p></div>
        <div><label className="block text-sm font-medium mb-1">Meta Description (SEO, max 160)</label><textarea rows={2} value={form.metaDescription} onChange={(e) => set('metaDescription', e.target.value)} maxLength={160} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /><p className="text-xs text-gray-400 mt-0.5">{form.metaDescription.length}/160</p></div>
        <div><label className="block text-sm font-medium mb-1">Status</label><select value={form.status} onChange={(e) => set('status', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm"><option value="draft">Draft</option><option value="published">Published</option><option value="scheduled">Scheduled</option></select></div>
      </div>
      <div className="flex gap-3 mt-6">
        <button onClick={() => handleSave('draft')} disabled={saving} className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50">Save as Draft</button>
        <button onClick={() => handleSave('published')} disabled={saving} className="px-4 py-2 rounded-lg bg-purple-600 text-white text-sm font-medium hover:bg-purple-700 disabled:opacity-50 inline-flex items-center gap-2"><Save className="h-4 w-4" /> {saving ? 'Saving…' : 'Publish'}</button>
      </div>
    </div>
  );
}

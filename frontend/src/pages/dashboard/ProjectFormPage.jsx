import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { toast } from 'sonner';
import { Save, Trash2 } from 'lucide-react';

const TECH_OPTIONS = ['React','Next.js','Vue.js','Node.js','Express','MongoDB','WordPress','Shopify','PHP','Laravel','MySQL','Tailwind','JavaScript','TypeScript'];
const DEVICE_OPTIONS = ['Desktop','Tablet','Mobile'];
const CMS_OPTIONS = ['WordPress','Shopify','React','Vue','Next.js','Squarespace','Wix','Custom'];

export default function ProjectFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id) && id !== 'new';
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', shortDescription: '', description: '', cmsUsed: 'Custom', category: 'Web Development',
    techStack: [], devices: ['Desktop','Tablet','Mobile'], projectUrl: '', githubUrl: '', status: 'draft', featured: false,
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) api.get(`/api/projects/${id}`).then((r) => {
      const p = r.data.data;
      setForm({ title: p.title, shortDescription: p.shortDescription || '', description: p.description || '', cmsUsed: p.cmsUsed || 'Custom', category: p.category || 'Web Development', techStack: p.techStack || [], devices: p.devices || [], projectUrl: p.projectUrl || '', githubUrl: p.githubUrl || '', status: p.status, featured: p.featured });
    });
  }, [id]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const toggleArr = (k, val) => setForm((f) => ({ ...f, [k]: f[k].includes(val) ? f[k].filter((x) => x !== val) : [...f[k], val] }));

  const handleSave = async (statusOverride) => {
    setSaving(true);
    try {
      const body = { ...form, status: statusOverride || form.status };
      if (isEdit) await api.put(`/api/projects/${id}`, body);
      else await api.post('/api/projects', body);
      toast.success(isEdit ? 'Project updated' : 'Project created');
      navigate('/dashboard/projects');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    }
    setSaving(false);
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this project?')) return;
    await api.delete(`/api/projects/${id}`);
    toast.success('Deleted');
    navigate('/dashboard/projects');
  };

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{isEdit ? 'Edit Project' : 'New Project'}</h1>
        {isEdit && <button onClick={handleDelete} className="p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/30"><Trash2 className="h-5 w-5 text-red-500" /></button>}
      </div>

      <div className="space-y-5 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
        <div>
          <label className="block text-sm font-medium mb-1">Title *</label>
          <input value={form.title} onChange={(e) => set('title', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:ring-2 focus:ring-purple-500" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Short Description</label>
          <input value={form.shortDescription} onChange={(e) => set('shortDescription', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:ring-2 focus:ring-purple-500" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description (HTML)</label>
          <textarea rows={6} value={form.description} onChange={(e) => set('description', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:ring-2 focus:ring-purple-500 font-mono" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">CMS / Framework</label>
            <select value={form.cmsUsed} onChange={(e) => set('cmsUsed', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm">
              {CMS_OPTIONS.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <input value={form.category} onChange={(e) => set('category', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Technology Stack</label>
          <div className="flex flex-wrap gap-2">
            {TECH_OPTIONS.map((t) => (
              <button key={t} type="button" onClick={() => toggleArr('techStack', t)} className={`text-xs px-2 py-1 rounded-full border ${form.techStack.includes(t) ? 'bg-purple-600 text-white border-purple-600' : 'border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400'}`}>{t}</button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Devices</label>
          <div className="flex gap-3">
            {DEVICE_OPTIONS.map((d) => (
              <label key={d} className="flex items-center gap-1.5 text-sm">
                <input type="checkbox" checked={form.devices.includes(d)} onChange={() => toggleArr('devices', d)} className="rounded border-gray-300 text-purple-600 focus:ring-purple-500" /> {d}
              </label>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-1">Project URL</label><input value={form.projectUrl} onChange={(e) => set('projectUrl', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
          <div><label className="block text-sm font-medium mb-1">GitHub URL</label><input value={form.githubUrl} onChange={(e) => set('githubUrl', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
        </div>

        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.featured} onChange={(e) => set('featured', e.target.checked)} className="rounded border-gray-300 text-purple-600 focus:ring-purple-500" /> Featured</label>
          <label className="flex items-center gap-1.5 text-sm">Status:
            <select value={form.status} onChange={(e) => set('status', e.target.value)} className="px-2 py-1 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm">
              <option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option>
            </select>
          </label>
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button onClick={() => handleSave('draft')} disabled={saving} className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50">Save as Draft</button>
        <button onClick={() => handleSave('published')} disabled={saving} className="px-4 py-2 rounded-lg bg-purple-600 text-white text-sm font-medium hover:bg-purple-700 disabled:opacity-50 inline-flex items-center gap-2"><Save className="h-4 w-4" /> {saving ? 'Saving…' : 'Publish'}</button>
      </div>
    </div>
  );
}

import { useState, useEffect, useCallback } from 'react';
import api from '../../utils/api';
import { formatBytes, formatDate } from '../../utils/helpers';
import { Upload, Trash2, Pencil, X, Copy, Check } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { toast } from 'sonner';

export default function MediaPage() {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [editForm, setEditForm] = useState({ altText: '', tags: '' });
  const [copied, setCopied] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/api/media?limit=100');
      setMedia(data.data);
    } catch { /* silent */ }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const onDrop = useCallback(async (files) => {
    if (!files.length) return;
    setUploading(true);
    try {
      const fd = new FormData();
      files.forEach((f) => fd.append('images', f));
      await api.post('/api/media/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(`${files.length} file(s) uploaded`);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    }
    setUploading(false);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { 'image/*': [] }, maxFiles: 10 });

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this file?')) return;
    await api.delete(`/api/media/${id}`);
    setMedia((m) => m.filter((x) => x._id !== id));
    if (selected?._id === id) setSelected(null);
    toast.success('Deleted');
  };

  const handleSave = async () => {
    if (!selected) return;
    await api.put(`/api/media/${selected._id}`, { altText: editForm.altText, tags: editForm.tags.split(',').map((t) => t.trim()).filter(Boolean) });
    toast.success('Updated');
    setSelected(null);
    load();
  };

  const openEdit = (m) => {
    setSelected(m);
    setEditForm({ altText: m.altText || '', tags: (m.tags || []).join(', ') });
  };

  const copyUrl = (url) => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    toast.success('URL copied');
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Media Library</h1>

      {/* Dropzone */}
      <div {...getRootProps()} className={`border-2 border-dashed rounded-xl p-8 text-center mb-6 transition-colors cursor-pointer ${isDragActive ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20' : 'border-gray-300 dark:border-gray-700 hover:border-purple-400'}`}>
        <input {...getInputProps()} />
        <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
        <p className="text-sm text-gray-600 dark:text-gray-400">{uploading ? 'Uploading…' : 'Drag images here or click to browse'}</p>
        <p className="text-xs text-gray-400 mt-1">JPEG, PNG, WebP, GIF — max 10 MB</p>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {[1,2,3,4,5,6].map((i) => <div key={i} className="h-32 rounded-xl bg-gray-200 dark:bg-gray-800 animate-pulse" />)}
        </div>
      ) : media.length === 0 ? (
        <p className="text-center text-gray-500 py-20">No files uploaded yet.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {media.map((m) => (
            <div key={m._id} className="group relative rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-square">
              <img src={m.url} alt={m.altText || m.originalName} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                <div className="flex justify-end gap-1">
                  <button onClick={() => copyUrl(m.url)} className="p-1 rounded bg-white/20 hover:bg-white/40"><Copy className="h-3.5 w-3.5 text-white" /></button>
                  <button onClick={() => openEdit(m)} className="p-1 rounded bg-white/20 hover:bg-white/40"><Pencil className="h-3.5 w-3.5 text-white" /></button>
                  <button onClick={() => handleDelete(m._id)} className="p-1 rounded bg-red-500/60 hover:bg-red-500/80"><Trash2 className="h-3.5 w-3.5 text-white" /></button>
                </div>
                <div>
                  <p className="text-[10px] text-white truncate">{m.originalName}</p>
                  <p className="text-[10px] text-white/70">{formatBytes(m.size)} · {formatDate(m.createdAt)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Edit Media</h2>
              <button onClick={() => setSelected(null)}><X className="h-5 w-5" /></button>
            </div>
            <img src={selected.url} alt="" className="w-full h-48 object-cover rounded-xl mb-4" />
            <div className="space-y-3">
              <div><label className="block text-sm font-medium mb-1">Alt Text</label><input value={editForm.altText} onChange={(e) => setEditForm((f) => ({ ...f, altText: e.target.value }))} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
              <div><label className="block text-sm font-medium mb-1">Tags (comma-separated)</label><input value={editForm.tags} onChange={(e) => setEditForm((f) => ({ ...f, tags: e.target.value }))} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
              <div className="flex items-center gap-2 text-sm text-gray-500"><Copy className="h-4 w-4" /> <span className="truncate">{selected.url}</span></div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => copyUrl(selected.url)} className="flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 text-sm">{copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />} Copy URL</button>
              <button onClick={handleSave} className="px-4 py-2 rounded-lg bg-purple-600 text-white text-sm font-medium hover:bg-purple-700">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

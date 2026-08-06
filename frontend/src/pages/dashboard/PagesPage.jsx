import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { formatDate } from '../../utils/helpers';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export default function PagesPage() {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => { setLoading(true); try { const { data } = await api.get('/api/pages'); setPages(data.data); } catch {} setLoading(false); };
  useEffect(() => { load(); }, []);

  const handleDelete = async (id, title) => { if (!window.confirm(`Delete "${title}"?`)) return; await api.delete(`/api/pages/${id}`); toast.success('Deleted'); load(); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Pages</h1>
        <Link to="/dashboard/pages/new" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 text-white text-sm font-medium hover:bg-purple-700"><Plus className="h-4 w-4" /> New Page</Link>
      </div>
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-gray-200 dark:border-gray-800 text-left text-xs text-gray-500 uppercase">
            <th className="px-4 py-3">Title</th><th className="px-4 py-3">Slug</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Updated</th><th className="px-4 py-3 text-right">Actions</th>
          </tr></thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {loading ? <tr><td colSpan={5} className="px-4 py-10 text-center text-gray-400">Loading…</td></tr> :
            pages.map((p) => (
              <tr key={p._id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{p.title}</td>
                <td className="px-4 py-3 text-gray-500 text-xs font-mono">/{p.slug}</td>
                <td className="px-4 py-3"><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${p.status === 'published' ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300'}`}>{p.status}</span></td>
                <td className="px-4 py-3 text-gray-500 text-xs">{formatDate(p.updatedAt)}</td>
                <td className="px-4 py-3 text-right"><div className="inline-flex gap-1"><Link to={`/dashboard/pages/edit/${p._id}`} className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700"><Pencil className="h-4 w-4 text-gray-400" /></Link><button onClick={() => handleDelete(p._id, p.title)} className="p-1.5 rounded hover:bg-red-100 dark:hover:bg-red-900/30"><Trash2 className="h-4 w-4 text-red-500" /></button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { formatDate } from '../../utils/helpers';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  const load = async (p = 1) => { setLoading(true); try { const { data } = await api.get(`/api/posts?page=${p}&limit=20`); setPosts(data.data); setPagination(data.pagination); } catch {} setLoading(false); };
  useEffect(() => { load(page); }, [page]);

  const handleDelete = async (id, title) => { if (!window.confirm(`Delete "${title}"?`)) return; await api.delete(`/api/posts/${id}`); toast.success('Deleted'); load(page); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Posts</h1>
        <Link to="/dashboard/posts/new" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 text-white text-sm font-medium hover:bg-purple-700"><Plus className="h-4 w-4" /> New Post</Link>
      </div>
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-gray-200 dark:border-gray-800 text-left text-xs text-gray-500 uppercase">
            <th className="px-4 py-3">Title</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Date</th><th className="px-4 py-3 text-right">Actions</th>
          </tr></thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {loading ? <tr><td colSpan={5} className="px-4 py-10 text-center text-gray-400">Loading…</td></tr> :
            posts.map((p) => (
              <tr key={p._id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{p.title}</td>
                <td className="px-4 py-3 text-gray-500">{p.category}</td>
                <td className="px-4 py-3"><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${p.status === 'published' ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300'}`}>{p.status}</span></td>
                <td className="px-4 py-3 text-gray-500 text-xs">{formatDate(p.createdAt)}</td>
                <td className="px-4 py-3 text-right"><div className="inline-flex gap-1"><Link to={`/dashboard/posts/edit/${p._id}`} className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700"><Pencil className="h-4 w-4 text-gray-400" /></Link><button onClick={() => handleDelete(p._id, p.title)} className="p-1.5 rounded hover:bg-red-100 dark:hover:bg-red-900/30"><Trash2 className="h-4 w-4 text-red-500" /></button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pagination.pages > 1 && (
        <div className="flex justify-center gap-2 mt-4">{Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => <button key={p} onClick={() => setPage(p)} className={`w-8 h-8 rounded-lg text-sm ${p === page ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-800'}`}>{p}</button>)}</div>
      )}
    </div>
  );
}

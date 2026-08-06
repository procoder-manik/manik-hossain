import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { formatDate } from '../../utils/helpers';
import { Plus, Pencil, Trash2, Eye } from 'lucide-react';
import { toast } from 'sonner';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  const load = async (p = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: p, limit: 20 });
      if (filter) params.set('status', filter);
      const { data } = await api.get(`/api/projects?${params}`);
      setProjects(data.data);
      setPagination(data.pagination);
    } catch { /* silent */ }
    setLoading(false);
  };

  useEffect(() => { load(page); }, [page, filter]);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await api.delete(`/api/projects/${id}`);
      toast.success('Project deleted');
      load(page);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  const statusBadge = (s) => {
    const colors = { draft: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300', published: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300', archived: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400' };
    return <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${colors[s] || colors.draft}`}>{s}</span>;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Projects</h1>
        <Link to="/dashboard/projects/new" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 text-white text-sm font-medium hover:bg-purple-700">
          <Plus className="h-4 w-4" /> New Project
        </Link>
      </div>

      <div className="flex gap-2 mb-4">
        {['', 'published', 'draft', 'archived'].map((f) => (
          <button key={f} onClick={() => { setFilter(f); setPage(1); }} className={`text-xs px-3 py-1 rounded-full ${filter === f ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
            {f || 'All'}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-gray-200 dark:border-gray-800 text-left text-xs text-gray-500 uppercase">
            <th className="px-4 py-3">Title</th><th className="px-4 py-3">CMS</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Created</th><th className="px-4 py-3 text-right">Actions</th>
          </tr></thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {loading ? <tr><td colSpan={5} className="px-4 py-10 text-center text-gray-400">Loading…</td></tr> :
            projects.length === 0 ? <tr><td colSpan={5} className="px-4 py-10 text-center text-gray-400">No projects yet.</td></tr> :
            projects.map((p) => (
              <tr key={p._id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{p.title}</td>
                <td className="px-4 py-3 text-gray-500">{p.cmsUsed}</td>
                <td className="px-4 py-3">{statusBadge(p.status)}</td>
                <td className="px-4 py-3 text-gray-500 text-xs">{formatDate(p.createdAt)}</td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex gap-1">
                    {p.projectUrl && <a href={p.projectUrl} target="_blank" rel="noreferrer" className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700"><Eye className="h-4 w-4 text-gray-400" /></a>}
                    <Link to={`/dashboard/projects/edit/${p._id}`} className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700"><Pencil className="h-4 w-4 text-gray-400" /></Link>
                    <button onClick={() => handleDelete(p._id, p.title)} className="p-1.5 rounded hover:bg-red-100 dark:hover:bg-red-900/30"><Trash2 className="h-4 w-4 text-red-500" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagination.pages > 1 && (
        <div className="flex justify-center gap-2 mt-4">
          {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
            <button key={p} onClick={() => setPage(p)} className={`w-8 h-8 rounded-lg text-sm ${p === page ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-800'}`}>{p}</button>
          ))}
        </div>
      )}
    </div>
  );
}

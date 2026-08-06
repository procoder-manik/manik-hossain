import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { formatDate, randomPassword } from '../../utils/helpers';
import { Plus, Pencil, Trash2, X, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | { mode: 'create'|'edit', data }
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'editor' });

  const load = async () => {
    setLoading(true);
    try { const { data } = await api.get('/api/users?limit=100'); setUsers(data.data); } catch { /* */ }
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const openCreate = () => { setForm({ name: '', email: '', password: randomPassword(), role: 'editor' }); setModal({ mode: 'create' }); };
  const openEdit = (u) => { setForm({ name: u.name, email: u.email, password: '', role: u.role }); setModal({ mode: 'edit', data: u }); };

  const handleSave = async () => {
    try {
      if (modal.mode === 'create') {
        await api.post('/api/users', form);
        toast.success('User created');
      } else {
        const body = { ...form };
        if (!body.password) delete body.password;
        await api.put(`/api/users/${modal.data._id}`, body);
        toast.success('User updated');
      }
      setModal(null);
      load();
    } catch (err) { toast.error(err.response?.data?.message || 'Save failed'); }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete user "${name}"?`)) return;
    try { await api.delete(`/api/users/${id}`); toast.success('Deleted'); load(); }
    catch (err) { toast.error(err.response?.data?.message || 'Delete failed'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Users</h1>
        <button onClick={openCreate} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 text-white text-sm font-medium hover:bg-purple-700"><Plus className="h-4 w-4" /> New User</button>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-gray-200 dark:border-gray-800 text-left text-xs text-gray-500 uppercase">
            <th className="px-4 py-3">Name</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Role</th><th className="px-4 py-3">Joined</th><th className="px-4 py-3 text-right">Actions</th>
          </tr></thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {loading ? <tr><td colSpan={5} className="px-4 py-10 text-center text-gray-400">Loading…</td></tr> :
            users.map((u) => (
              <tr key={u._id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{u.name}</td>
                <td className="px-4 py-3 text-gray-500">{u.email}</td>
                <td className="px-4 py-3"><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${u.role === 'admin' ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300' : u.role === 'editor' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'}`}>{u.role}</span></td>
                <td className="px-4 py-3 text-gray-500 text-xs">{formatDate(u.createdAt)}</td>
                <td className="px-4 py-3 text-right"><div className="inline-flex gap-1"><button onClick={() => openEdit(u)} className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700"><Pencil className="h-4 w-4 text-gray-400" /></button><button onClick={() => handleDelete(u._id, u.name)} className="p-1.5 rounded hover:bg-red-100 dark:hover:bg-red-900/30"><Trash2 className="h-4 w-4 text-red-500" /></button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setModal(null)}>
          <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">{modal.mode === 'create' ? 'New User' : 'Edit User'}</h2>
              <button onClick={() => setModal(null)}><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-3">
              <div><label className="block text-sm font-medium mb-1">Name</label><input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
              <div><label className="block text-sm font-medium mb-1">Email</label><input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" /></div>
              <div>
                <label className="block text-sm font-medium mb-1">Password {modal.mode === 'edit' && '(leave blank to keep)'}</label>
                <div className="flex gap-2">
                  <input value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm" />
                  <button type="button" onClick={() => setForm((f) => ({ ...f, password: randomPassword() }))} className="p-2 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800" title="Generate password"><RefreshCw className="h-4 w-4" /></button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Role</label>
                <select value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm">
                  <option value="admin">Admin</option><option value="editor">Editor</option><option value="viewer">Viewer</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setModal(null)} className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 text-sm">Cancel</button>
              <button onClick={handleSave} className="px-4 py-2 rounded-lg bg-purple-600 text-white text-sm font-medium hover:bg-purple-700">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

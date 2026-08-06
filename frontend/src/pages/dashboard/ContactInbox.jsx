import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { formatDate, truncate } from '../../utils/helpers';
import { Mail, MailOpen, Trash2, Archive, Eye, X } from 'lucide-react';
import { toast } from 'sonner';

export default function ContactInbox() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [selected, setSelected] = useState(null);

  const load = async () => {
    setLoading(true);
    try { const params = new URLSearchParams({ limit: 50 }); if (filter) params.set('status', filter); const { data } = await api.get(`/api/contact/messages?${params}`); setMessages(data.data); } catch { /* */ }
    setLoading(false);
  };
  useEffect(() => { load(); }, [filter]);

  const handleStatus = async (id, status) => { await api.put(`/api/contact/messages/${id}`, { status }); toast.success(`Marked as ${status}`); setSelected(null); load(); };
  const handleDelete = async (id) => { if (!window.confirm('Delete this message?')) return; await api.delete(`/api/contact/messages/${id}`); toast.success('Deleted'); setSelected(null); load(); };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Contact Inbox</h1>

      <div className="flex gap-2 mb-4">
        {[{ v: '', l: 'All' }, { v: 'new', l: 'Unread' }, { v: 'read', l: 'Read' }, { v: 'archived', l: 'Archived' }].map(({ v, l }) => (
          <button key={v} onClick={() => setFilter(v)} className={`text-xs px-3 py-1 rounded-full ${filter === v ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>{l}</button>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-gray-200 dark:border-gray-800 text-left text-xs text-gray-500 uppercase">
            <th className="px-4 py-3 w-8"></th><th className="px-4 py-3">From</th><th className="px-4 py-3">Service</th><th className="px-4 py-3">Message</th><th className="px-4 py-3">Date</th><th className="px-4 py-3 text-right">Actions</th>
          </tr></thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {loading ? <tr><td colSpan={6} className="px-4 py-10 text-center text-gray-400">Loading…</td></tr> :
            messages.length === 0 ? <tr><td colSpan={6} className="px-4 py-10 text-center text-gray-400">No messages.</td></tr> :
            messages.map((m) => (
              <tr key={m._id} onClick={() => { setSelected(m); if (m.status === 'new') handleStatus(m._id, 'read'); }} className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <td className="px-4 py-3">{m.status === 'new' ? <Mail className="h-4 w-4 text-purple-500" /> : <MailOpen className="h-4 w-4 text-gray-300" />}</td>
                <td className="px-4 py-3"><p className="font-medium text-gray-900 dark:text-white">{m.name}</p><p className="text-xs text-gray-500">{m.email}</p></td>
                <td className="px-4 py-3 text-gray-500 text-xs">{m.serviceType || '—'}</td>
                <td className="px-4 py-3 text-gray-500 text-xs max-w-xs truncate">{truncate(m.message, 60)}</td>
                <td className="px-4 py-3 text-gray-500 text-xs whitespace-nowrap">{formatDate(m.createdAt)}</td>
                <td className="px-4 py-3 text-right"><div className="inline-flex gap-1"><button onClick={(e) => { e.stopPropagation(); setSelected(m); }} className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700"><Eye className="h-4 w-4 text-gray-400" /></button><button onClick={(e) => { e.stopPropagation(); handleDelete(m._id); }} className="p-1.5 rounded hover:bg-red-100 dark:hover:bg-red-900/30"><Trash2 className="h-4 w-4 text-red-500" /></button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Message detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Message</h2>
              <button onClick={() => setSelected(null)}><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-2 text-sm mb-6">
              <p><strong>From:</strong> {selected.name} ({selected.email})</p>
              {selected.phone && <p><strong>Phone:</strong> {selected.phone}</p>}
              {selected.serviceType && <p><strong>Service:</strong> {selected.serviceType}</p>}
              <p><strong>Date:</strong> {formatDate(selected.createdAt)}</p>
              <p className="mt-3 text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{selected.message}</p>
            </div>
            <div className="flex gap-2">
              {selected.status !== 'read' && <button onClick={() => handleStatus(selected._id, 'read')} className="flex items-center gap-1 px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-800 text-sm"><MailOpen className="h-4 w-4" /> Mark read</button>}
              <button onClick={() => handleStatus(selected._id, 'archived')} className="flex items-center gap-1 px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-800 text-sm"><Archive className="h-4 w-4" /> Archive</button>
              <button onClick={() => handleDelete(selected._id)} className="flex items-center gap-1 px-3 py-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 text-sm"><Trash2 className="h-4 w-4" /> Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

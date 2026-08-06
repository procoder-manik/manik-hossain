import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { FolderKanban, Mail, Briefcase, Users, FileText, ArrowUpRight } from 'lucide-react';
import { formatDate } from '../../utils/helpers';

const STAT_COLORS = [
  'bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400',
  'bg-sky-100 text-sky-600 dark:bg-sky-900/40 dark:text-sky-400',
  'bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400',
  'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400',
];

export default function DashboardOverview() {
  const [stats, setStats] = useState({ projects: 0, services: 0, contacts: 0, posts: 0, users: 0 });
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [projects, services, contacts, posts, users, msgs] = await Promise.all([
          api.get('/api/projects?limit=1&status=published').catch(() => ({ data: { pagination: { total: 0 } } })),
          api.get('/api/services?limit=1').catch(() => ({ data: { pagination: { total: 0 } } })),
          api.get('/api/contact/messages?limit=1').catch(() => ({ data: { pagination: { total: 0 } } })),
          api.get('/api/posts?limit=1').catch(() => ({ data: { pagination: { total: 0 } } })),
          api.get('/api/users?limit=1').catch(() => ({ data: { pagination: { total: 0 } } })),
          api.get('/api/contact/messages?limit=5&status=new').catch(() => ({ data: { data: [] } })),
        ]);
        setStats({
          projects: projects.data.pagination.total,
          services: services.data.data?.length || services.data.pagination.total,
          contacts: contacts.data.pagination.total,
          posts: posts.data.pagination.total,
          users: users.data.pagination.total,
        });
        setMessages(msgs.data.data);
      } catch { /* silent */ }
    };
    load();
  }, []);

  const cards = [
    { label: 'Projects', value: stats.projects, icon: FolderKanban },
    { label: 'Services', value: stats.services, icon: Briefcase },
    { label: 'Contact Messages', value: stats.contacts, icon: Mail },
    { label: 'Blog Posts', value: stats.posts, icon: FileText },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Overview</h1>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((c, i) => (
          <div key={c.label} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${STAT_COLORS[i]}`}>
              <c.icon className="h-5 w-5" />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{c.value}</p>
            <p className="text-xs text-gray-500">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Recent messages */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
        <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Recent Messages</h2>
          <a href="/dashboard/inbox" className="text-xs text-purple-600 dark:text-purple-400 flex items-center gap-0.5 hover:underline">View all <ArrowUpRight className="h-3 w-3" /></a>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {messages.length === 0 ? (
            <p className="p-4 text-sm text-gray-500">No new messages.</p>
          ) : messages.map((m) => (
            <div key={m._id} className="px-4 py-3 flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{m.name}</p>
                <p className="text-xs text-gray-500 truncate">{m.message}</p>
              </div>
              <span className="text-[10px] text-gray-400 shrink-0 ml-4">{formatDate(m.createdAt)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

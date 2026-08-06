import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import {
  LayoutDashboard,
  FolderKanban,
  Briefcase,
  FileText,
  Newspaper,
  Image,
  Users,
  CreditCard,
  Mail,
  Settings,
  LogOut,
  Sun,
  Moon,
  Menu,
  X,
  ChevronLeft,
} from 'lucide-react';
import { useState } from 'react';

const NAV_ITEMS = [
  { to: '/dashboard', end: true, label: 'Overview', icon: LayoutDashboard },
  { heading: 'Content' },
  { to: '/dashboard/projects', label: 'Projects', icon: FolderKanban },
  { to: '/dashboard/services', label: 'Services', icon: Briefcase },
  { to: '/dashboard/pages', label: 'Pages', icon: FileText },
  { to: '/dashboard/posts', label: 'Posts', icon: Newspaper },
  { to: '/dashboard/media', label: 'Media Library', icon: Image },
  { heading: 'Manage' },
  { to: '/dashboard/users', label: 'Users & Roles', icon: Users, roles: ['admin'] },
  { to: '/dashboard/pricing', label: 'Pricing', icon: CreditCard },
  { to: '/dashboard/inbox', label: 'Contact Inbox', icon: Mail },
  { heading: 'Settings' },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings, roles: ['admin'] },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { dark, toggle } = useTheme();
  const { user, isAdmin } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const visibleItems = NAV_ITEMS.filter(
    (item) => !item.roles || (isAdmin && item.roles.includes('admin'))
  );

  const handleLogout = () => {
    dispatch(logout());
    navigate('/dashboard/login');
  };

  const sidebar = (
    <nav className="flex flex-col h-full">
      {/* Brand */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-200 dark:border-gray-800">
        {!collapsed && (
          <span className="text-lg font-bold gradient-text">Manik Agency</span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-800 hidden lg:flex"
        >
          <ChevronLeft className={`h-5 w-5 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-2 px-2">
        {visibleItems.map((item, i) =>
          item.heading ? (
            <p
              key={i}
              className={`text-xs font-semibold uppercase tracking-wider mt-4 mb-1 px-2 text-gray-400 dark:text-gray-500 ${collapsed ? 'hidden' : ''}`}
            >
              {item.heading}
            </p>
          ) : (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors mb-0.5 ${
                  isActive
                    ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'
                } ${collapsed ? 'justify-center' : ''}`
              }
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          )
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 dark:border-gray-800 p-3 space-y-2">
        {!collapsed && (
          <p className="text-xs text-gray-400 truncate px-2">
            {user?.name} · {user?.role}
          </p>
        )}
        <button
          onClick={toggle}
          className="flex items-center gap-3 w-full rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
        >
          {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          {!collapsed && <span>{dark ? 'Light mode' : 'Dark mode'}</span>}
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full rounded-lg px-3 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
        >
          <LogOut className="h-5 w-5" />
          {!collapsed && <span>Log out</span>}
        </button>
      </div>
    </nav>
  );

  return (
    <>
      {/* Mobile top bar */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-white dark:bg-gray-900 shadow-md lg:hidden"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-40 h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
          ${collapsed ? 'w-16' : 'w-60'}
        `}
      >
        {sidebar}
      </aside>

      {/* Spacer that shifts main content on large screens */}
      <div className={`hidden lg:block shrink-0 transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'}`} />
    </>
  );
}

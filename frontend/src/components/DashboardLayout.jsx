import { Outlet } from 'react-router-dom';
import Sidebar from './Dashboard/Sidebar.jsx';
import { useTheme } from '../hooks/useTheme';

export default function DashboardLayout() {
  useTheme(); // ensures class stays in sync

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-950">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
}

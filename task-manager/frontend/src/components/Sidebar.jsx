import { LayoutDashboard, LogOut, Moon, Sun, UserCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isDark, setIsDark }) => {
  const { user, logout } = useAuth();

  return (
    <aside className="glass flex w-full flex-col gap-6 rounded-2xl p-5 md:w-72">
      <div>
        <h1 className="text-xl font-semibold">TaskFlow Pro</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">Modern productivity cockpit</p>
      </div>

      <div className="rounded-xl bg-brand-50 p-4 dark:bg-slate-800">
        <div className="mb-1 flex items-center gap-2 font-medium">
          <UserCircle2 size={18} /> {user?.name}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
      </div>

      <nav className="space-y-2 text-sm">
        <div className="flex items-center gap-2 rounded-lg bg-brand-500/10 p-3 text-brand-700 dark:text-brand-50">
          <LayoutDashboard size={16} /> Dashboard
        </div>
      </nav>

      <button
        type="button"
        onClick={() => setIsDark((prev) => !prev)}
        className="flex items-center justify-center gap-2 rounded-lg border px-3 py-2"
      >
        {isDark ? <Sun size={16} /> : <Moon size={16} />} {isDark ? 'Light Mode' : 'Dark Mode'}
      </button>

      <button
        type="button"
        onClick={logout}
        className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-white dark:bg-white dark:text-slate-900"
      >
        <LogOut size={16} /> Logout
      </button>
    </aside>
  );
};

export default Sidebar;

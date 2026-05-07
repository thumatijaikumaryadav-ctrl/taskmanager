import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AppShell = ({ children }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">
        <aside className="w-64 bg-white border-r">
          <div className="p-6 border-b">
            <h1 className="text-xl font-semibold">Team Task</h1>
            <p className="text-sm text-slate-500">{user?.role || 'Member'}</p>
          </div>
          <nav className="p-6 space-y-3">
            <Link className="block rounded px-3 py-2 text-slate-700 hover:bg-slate-100" to="/dashboard">Dashboard</Link>
            <Link className="block rounded px-3 py-2 text-slate-700 hover:bg-slate-100" to="/projects">Projects</Link>
            <Link className="block rounded px-3 py-2 text-slate-700 hover:bg-slate-100" to="/tasks">Tasks</Link>
            <button
              className="mt-4 w-full rounded bg-slate-900 px-3 py-2 text-white"
              onClick={() => {
                logout();
                navigate('/login');
              }}
            >
              Logout
            </button>
          </nav>
        </aside>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
};

export default AppShell;

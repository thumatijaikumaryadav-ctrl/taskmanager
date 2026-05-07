import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Dashboard = () => {
  const { user } = useAuth();
  const [counts, setCounts] = useState({ projects: 0, tasks: 0, completed: 0, overdue: 0, inProgress: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const [projectsRes, tasksRes] = await Promise.all([api.get('/projects'), api.get('/tasks')]);
        const projects = projectsRes.data.projects || [];
        const tasks = tasksRes.data.tasks || [];
        const completed = tasks.filter((t) => t.status === 'DONE').length;
        const overdue = tasks.filter((t) => t.status === 'OVERDUE').length;
        const inProgress = tasks.filter((t) => t.status === 'IN_PROGRESS').length;

        setCounts({
          projects: projects.length,
          tasks: tasks.length,
          completed,
          overdue,
          inProgress,
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  if (!user || loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading dashboard...</div>;
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Dashboard</h1>
          <p className="text-slate-600">Welcome back, {user.name}</p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <p className="text-sm uppercase tracking-wide text-slate-500">Projects</p>
          <p className="mt-4 text-3xl font-semibold">{counts.projects}</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <p className="text-sm uppercase tracking-wide text-slate-500">Tasks</p>
          <p className="mt-4 text-3xl font-semibold">{counts.tasks}</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <p className="text-sm uppercase tracking-wide text-slate-500">Completed</p>
          <p className="mt-4 text-3xl font-semibold">{counts.completed}</p>
        </div>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <p className="text-sm uppercase tracking-wide text-slate-500">In progress</p>
          <p className="mt-4 text-3xl font-semibold">{counts.inProgress}</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <p className="text-sm uppercase tracking-wide text-slate-500">Overdue</p>
          <p className="mt-4 text-3xl font-semibold">{counts.overdue}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
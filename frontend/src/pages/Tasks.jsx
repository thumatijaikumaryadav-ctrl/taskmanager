import { useEffect, useState } from 'react';
import api from '../services/api';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data.tasks);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load tasks');
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-6">Tasks</h1>
      {error && <div className="mb-4 rounded border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>}
      <div className="grid gap-4">
        {tasks.map((task) => (
          <div key={task.id} className="rounded bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">{task.title}</h2>
                <p className="text-sm text-slate-500">{task.project?.title || 'No project'}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm uppercase tracking-wide text-slate-700">{task.status}</span>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <div>
                <p className="text-sm text-slate-500">Priority</p>
                <p>{task.priority}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Assigned to</p>
                <p>{task.assignee?.name || 'Unassigned'}</p>
              </div>
            </div>
            {task.dueDate && <p className="mt-4 text-sm text-slate-500">Due {new Date(task.dueDate).toLocaleDateString()}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tasks;

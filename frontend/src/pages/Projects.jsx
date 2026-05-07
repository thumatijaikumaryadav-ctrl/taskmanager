import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const projectSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  status: z.enum(['ACTIVE', 'COMPLETED', 'ON_HOLD']).optional(),
});

const Projects = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: { status: 'ACTIVE' },
  });

  const fetchProjects = async () => {
    try {
      const res = await api.get('/projects');
      setProjects(res.data.projects);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load projects');
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const onSubmit = async (data) => {
    try {
      await api.post('/projects', data);
      fetchProjects();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create project');
    }
  };

  const addMember = async () => {
    if (!selectedProject) return;
    try {
      await api.post(`/projects/${selectedProject.id}/members`, { email: memberEmail });
      setMemberEmail('');
      fetchProjects();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to add member');
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-6">Projects</h1>
      {error && <div className="mb-4 rounded border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>}
      {user?.role === 'ADMIN' && (
        <div className="mb-8 rounded bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Create Project</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
            <input {...register('title')} placeholder="Project title" className="border p-3 rounded" />
            {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
            <textarea {...register('description')} placeholder="Description" className="border p-3 rounded" rows="3" />
            <select {...register('status')} className="border p-3 rounded">
              <option value="ACTIVE">ACTIVE</option>
              <option value="COMPLETED">COMPLETED</option>
              <option value="ON_HOLD">ON_HOLD</option>
            </select>
            <button className="w-fit rounded bg-slate-900 px-4 py-2 text-white">Create project</button>
          </form>
        </div>
      )}
      <div className="grid gap-6">
        {projects.map((project) => (
          <div key={project.id} className="rounded bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="text-sm text-slate-500">{project.description}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm uppercase tracking-wide text-slate-700">{project.status}</span>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <div>
                <p className="text-sm text-slate-500">Created by</p>
                <p>{project.creator.name}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Members</p>
                <p>{project.members.length} team members</p>
              </div>
            </div>
            <div className="mt-4">
              <button
                className="rounded bg-slate-900 px-3 py-2 text-white"
                onClick={() => setSelectedProject(project)}
              >
                Manage members
              </button>
            </div>
          </div>
        ))}
      </div>
      {selectedProject && (
        <div className="mt-8 rounded bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Add member to {selectedProject.title}</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              value={memberEmail}
              onChange={(e) => setMemberEmail(e.target.value)}
              placeholder="Member email"
              className="flex-1 border p-3 rounded"
            />
            <button className="rounded bg-blue-600 px-4 py-3 text-white" onClick={addMember}>Add member</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;

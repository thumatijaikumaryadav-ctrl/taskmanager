const prisma = require('../services/prismaClient');
const { z } = require('zod');

const taskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  status: z.enum(['TODO', 'IN_PROGRESS', 'DONE', 'OVERDUE']).optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
  dueDate: z.string().optional(),
  assignedTo: z.string().optional(),
  projectId: z.string().min(1),
});

const statusSchema = z.object({
  status: z.enum(['TODO', 'IN_PROGRESS', 'DONE', 'OVERDUE']),
});

exports.getTasks = async (req, res) => {
  let where = {};
  if (req.user.role !== 'ADMIN') {
    where = {
      OR: [
        { assignedTo: req.user.id },
        { project: { members: { some: { userId: req.user.id } } } },
      ],
    };
  }

  const tasks = await prisma.task.findMany({
    where,
    include: { project: true, assignee: true, creator: true },
    orderBy: { dueDate: 'asc' },
  });

  res.json({ tasks });
};

exports.createTask = async (req, res) => {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const payload = taskSchema.parse(req.body);
  const task = await prisma.task.create({
    data: {
      title: payload.title,
      description: payload.description || '',
      status: payload.status || 'TODO',
      priority: payload.priority || 'MEDIUM',
      dueDate: payload.dueDate ? new Date(payload.dueDate) : null,
      assignedTo: payload.assignedTo || null,
      projectId: payload.projectId,
      createdBy: req.user.id,
    },
  });

  res.status(201).json({ task });
};

exports.getTaskById = async (req, res) => {
  const { id } = req.params;
  const task = await prisma.task.findUnique({
    where: { id },
    include: { project: true, assignee: true, creator: true },
  });

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  const isProjectMember = await prisma.projectMember.findFirst({
    where: { projectId: task.projectId, userId: req.user.id },
  });
  if (req.user.role !== 'ADMIN' && task.assignedTo !== req.user.id && !isProjectMember) {
    return res.status(403).json({ message: 'Access denied' });
  }

  res.json({ task });
};

exports.updateTask = async (req, res) => {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { id } = req.params;
  const payload = taskSchema.parse(req.body);

  const task = await prisma.task.update({
    where: { id },
    data: {
      title: payload.title,
      description: payload.description || '',
      status: payload.status || 'TODO',
      priority: payload.priority || 'MEDIUM',
      dueDate: payload.dueDate ? new Date(payload.dueDate) : null,
      assignedTo: payload.assignedTo || null,
      projectId: payload.projectId,
    },
  });

  res.json({ task });
};

exports.deleteTask = async (req, res) => {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { id } = req.params;
  await prisma.task.delete({ where: { id } });
  res.json({ message: 'Task deleted' });
};

exports.patchTaskStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = statusSchema.parse(req.body);

  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  if (req.user.role !== 'ADMIN' && task.assignedTo !== req.user.id) {
    return res.status(403).json({ message: 'Access denied' });
  }

  const updatedTask = await prisma.task.update({
    where: { id },
    data: { status },
  });

  res.json({ task: updatedTask });
};

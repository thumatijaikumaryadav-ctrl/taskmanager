const prisma = require('../services/prismaClient');
const { z } = require('zod');

const projectSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  status: z.enum(['ACTIVE', 'COMPLETED', 'ON_HOLD']).optional(),
});

const addMemberSchema = z.object({
  email: z.string().email(),
});

exports.getProjects = async (req, res) => {
  const where = req.user.role === 'ADMIN'
    ? {}
    : {
        OR: [
          { createdBy: req.user.id },
          { members: { some: { userId: req.user.id } } },
        ],
      };

  const projects = await prisma.project.findMany({
    where,
    include: {
      creator: true,
      members: { include: { user: true } },
      tasks: true,
    },
    orderBy: { updatedAt: 'desc' },
  });

  res.json({ projects });
};

exports.createProject = async (req, res) => {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const payload = projectSchema.parse(req.body);
  const project = await prisma.project.create({
    data: {
      title: payload.title,
      description: payload.description || '',
      status: payload.status || 'ACTIVE',
      createdBy: req.user.id,
    },
  });

  res.status(201).json({ project });
};

exports.getProjectById = async (req, res) => {
  const { id } = req.params;
  const project = await prisma.project.findUnique({
    where: { id },
    include: {
      creator: true,
      members: { include: { user: true } },
      tasks: true,
    },
  });

  if (!project) {
    return res.status(404).json({ message: 'Project not found' });
  }

  const isMember = project.members.some(member => member.userId === req.user.id);
  if (req.user.role !== 'ADMIN' && project.createdBy !== req.user.id && !isMember) {
    return res.status(403).json({ message: 'Access denied' });
  }

  res.json({ project });
};

exports.updateProject = async (req, res) => {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { id } = req.params;
  const payload = projectSchema.parse(req.body);

  const project = await prisma.project.update({
    where: { id },
    data: {
      title: payload.title,
      description: payload.description || '',
      status: payload.status || 'ACTIVE',
    },
  });

  res.json({ project });
};

exports.deleteProject = async (req, res) => {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { id } = req.params;
  await prisma.project.delete({ where: { id } });
  res.json({ message: 'Project deleted' });
};

exports.addProjectMember = async (req, res) => {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ message: 'Access denied' });
  }

  const { id } = req.params;
  const { email } = addMemberSchema.parse(req.body);

  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) {
    return res.status(404).json({ message: 'Project not found' });
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(404).json({ message: 'Member not found' });
  }

  const existing = await prisma.projectMember.findFirst({
    where: { projectId: id, userId: user.id },
  });
  if (existing) {
    return res.status(400).json({ message: 'User is already a project member' });
  }

  await prisma.projectMember.create({
    data: {
      projectId: id,
      userId: user.id,
    },
  });

  res.json({ message: 'Member added' });
};

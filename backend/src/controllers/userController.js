const prisma = require('../services/prismaClient');

exports.getUsers = async (req, res) => {
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, createdAt: true }
  });
  res.json({ users });
};

exports.getUserById = async (req, res) => {
  const { id } = req.params;
  if (req.user.role !== 'ADMIN' && req.user.id !== id) {
    return res.status(403).json({ message: 'Access denied' });
  }
  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, name: true, email: true, role: true, createdAt: true }
  });
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json({ user });
};

const prisma = require('../config/database');
const ApiError = require('../utils/ApiError');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination');

/**
 * Creates a new task for the authenticated user.
 */
const createTask = async (userId, { title, description, status }) => {
  const task = await prisma.task.create({
    data: {
      title,
      description: description || null,
      status: status || 'pending',
      userId,
    },
    include: {
      user: {
        select: { id: true, name: true, email: true },
      },
    },
  });

  return task;
};

/**
 * Gets all tasks with pagination.
 * Admin sees ALL tasks; regular users see only their own.
 * Supports filtering by status and search by title.
 */
const getAllTasks = async (user, query) => {
  const { page, limit, skip } = parsePagination(query);

  // Build where clause based on role
  const where = {};

  // Non-admin users can only see their own tasks
  if (user.role !== 'admin') {
    where.userId = user.id;
  }

  // Optional status filter
  if (query.status) {
    where.status = query.status;
  }

  // Optional search by title (SQLite LIKE is case-insensitive by default)
  if (query.search) {
    where.title = {
      contains: query.search,
    };
  }

  // Execute count + findMany in parallel
  const [total, tasks] = await Promise.all([
    prisma.task.count({ where }),
    prisma.task.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
    }),
  ]);

  const pagination = buildPaginationMeta(total, page, limit);

  return { tasks, pagination };
};

/**
 * Gets a single task by ID.
 * Admin can see any task; users can only see their own.
 */
const getTaskById = async (taskId, user) => {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
    include: {
      user: {
        select: { id: true, name: true, email: true },
      },
    },
  });

  if (!task) {
    throw ApiError.notFound('Task not found.');
  }

  // Check ownership for non-admin users
  if (user.role !== 'admin' && task.userId !== user.id) {
    throw ApiError.forbidden('You do not have permission to view this task.');
  }

  return task;
};

/**
 * Updates a task by ID.
 * Admin can update any task; users can only update their own.
 */
const updateTask = async (taskId, user, updateData) => {
  // First verify task exists and user has access
  const existingTask = await prisma.task.findUnique({
    where: { id: taskId },
  });

  if (!existingTask) {
    throw ApiError.notFound('Task not found.');
  }

  if (user.role !== 'admin' && existingTask.userId !== user.id) {
    throw ApiError.forbidden('You do not have permission to update this task.');
  }

  const updatedTask = await prisma.task.update({
    where: { id: taskId },
    data: updateData,
    include: {
      user: {
        select: { id: true, name: true, email: true },
      },
    },
  });

  return updatedTask;
};

/**
 * Deletes a task by ID.
 * Admin can delete any task; users can only delete their own.
 */
const deleteTask = async (taskId, user) => {
  const existingTask = await prisma.task.findUnique({
    where: { id: taskId },
  });

  if (!existingTask) {
    throw ApiError.notFound('Task not found.');
  }

  if (user.role !== 'admin' && existingTask.userId !== user.id) {
    throw ApiError.forbidden('You do not have permission to delete this task.');
  }

  await prisma.task.delete({ where: { id: taskId } });

  return { id: taskId };
};

module.exports = { createTask, getAllTasks, getTaskById, updateTask, deleteTask };

const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess, sendCreated, sendPaginated } = require('../utils/response');
const taskService = require('../services/task.service');

/**
 * @desc    Create a new task
 * @route   POST /api/v1/tasks
 * @access  Private
 */
const createTask = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(req.user.id, req.body);
  sendCreated(res, task, 'Task created successfully');
});

/**
 * @desc    Get all tasks (admin=all, user=own)
 * @route   GET /api/v1/tasks
 * @access  Private
 */
const getAllTasks = asyncHandler(async (req, res) => {
  const { tasks, pagination } = await taskService.getAllTasks(req.user, req.query);
  sendPaginated(res, tasks, pagination, 'Tasks fetched successfully');
});

/**
 * @desc    Get a single task by ID
 * @route   GET /api/v1/tasks/:id
 * @access  Private
 */
const getTaskById = asyncHandler(async (req, res) => {
  const task = await taskService.getTaskById(req.params.id, req.user);
  sendSuccess(res, task, 'Task fetched successfully');
});

/**
 * @desc    Update a task
 * @route   PUT /api/v1/tasks/:id
 * @access  Private
 */
const updateTask = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(req.params.id, req.user, req.body);
  sendSuccess(res, task, 'Task updated successfully');
});

/**
 * @desc    Delete a task
 * @route   DELETE /api/v1/tasks/:id
 * @access  Private
 */
const deleteTask = asyncHandler(async (req, res) => {
  await taskService.deleteTask(req.params.id, req.user);
  sendSuccess(res, null, 'Task deleted successfully');
});

module.exports = { createTask, getAllTasks, getTaskById, updateTask, deleteTask };

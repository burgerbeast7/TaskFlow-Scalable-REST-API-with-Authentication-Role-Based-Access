const Joi = require('joi');

const createTaskSchema = Joi.object({
  title: Joi.string().trim().min(1).max(200).required().messages({
    'string.min': 'Title must not be empty',
    'string.max': 'Title must be at most 200 characters',
    'any.required': 'Title is required',
  }),
  description: Joi.string().trim().max(2000).allow('', null).optional(),
  status: Joi.string().valid('pending', 'in_progress', 'completed').default('pending'),
});

const updateTaskSchema = Joi.object({
  title: Joi.string().trim().min(1).max(200).optional(),
  description: Joi.string().trim().max(2000).allow('', null).optional(),
  status: Joi.string().valid('pending', 'in_progress', 'completed').optional(),
}).min(1).messages({
  'object.min': 'At least one field must be provided for update',
});

const taskIdSchema = Joi.object({
  id: Joi.string().uuid().required().messages({
    'string.guid': 'Invalid task ID format',
    'any.required': 'Task ID is required',
  }),
});

const paginationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  status: Joi.string().valid('pending', 'in_progress', 'completed').optional(),
  search: Joi.string().trim().max(100).allow('').optional(),
});

module.exports = { createTaskSchema, updateTaskSchema, taskIdSchema, paginationSchema };

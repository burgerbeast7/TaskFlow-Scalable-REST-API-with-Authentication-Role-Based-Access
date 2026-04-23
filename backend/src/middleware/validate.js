const ApiError = require('../utils/ApiError');

/**
 * Middleware factory: Validates request body/query/params against a Joi schema.
 *
 * @param {object} schema - Joi schema object with optional body, query, params keys
 * @returns {Function} Express middleware
 *
 * Usage:
 *   validate({ body: registerSchema })
 *   validate({ query: paginationSchema, params: idSchema })
 */
const validate = (schema) => {
  return (req, res, next) => {
    const errors = [];

    for (const [key, joiSchema] of Object.entries(schema)) {
      if (!req[key]) continue;

      const { error, value } = joiSchema.validate(req[key], {
        abortEarly: false,
        stripUnknown: true,
      });

      if (error) {
        const fieldErrors = error.details.map((detail) => ({
          field: detail.path.join('.'),
          message: detail.message.replace(/"/g, ''),
        }));
        errors.push(...fieldErrors);
      } else {
        // Replace request data with validated (and stripped) values
        req[key] = value;
      }
    }

    if (errors.length > 0) {
      throw ApiError.badRequest('Validation failed', errors);
    }

    next();
  };
};

module.exports = validate;

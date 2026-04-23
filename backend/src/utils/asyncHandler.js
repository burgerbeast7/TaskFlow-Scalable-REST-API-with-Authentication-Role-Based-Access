/**
 * Wraps an async route handler to catch rejected promises
 * and forward them to Express error handling middleware.
 * Eliminates repetitive try-catch blocks in controllers.
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;

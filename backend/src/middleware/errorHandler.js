const ApiError = require('../utils/ApiError');

/**
 * Global error handling middleware.
 * Catches all errors thrown/forwarded in the Express pipeline
 * and returns a consistent JSON error response.
 */
const errorHandler = (err, req, res, next) => {
  let error = err;

  // If it's not our custom ApiError, wrap it
  if (!(error instanceof ApiError)) {
    const statusCode = error.statusCode || 500;
    const message = error.message || 'Internal Server Error';
    error = new ApiError(statusCode, message, [], false);
  }

  const response = {
    success: false,
    message: error.message,
    ...(error.errors.length > 0 && { errors: error.errors }),
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  };

  // Log server errors
  if (error.statusCode >= 500) {
    console.error('❌ Server Error:', err);
  }

  res.status(error.statusCode).json(response);
};

/**
 * 404 handler for undefined routes.
 */
const notFoundHandler = (req, res, next) => {
  next(ApiError.notFound(`Route ${req.originalUrl} not found`));
};

module.exports = { errorHandler, notFoundHandler };

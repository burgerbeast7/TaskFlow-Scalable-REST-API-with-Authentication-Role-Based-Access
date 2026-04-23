const config = require('../config');

/**
 * Parses pagination query parameters with safe defaults and limits.
 * @param {object} query - Express request query object
 * @returns {{ page: number, limit: number, skip: number }}
 */
const parsePagination = (query) => {
  let page = parseInt(query.page, 10);
  let limit = parseInt(query.limit, 10);

  if (isNaN(page) || page < 1) page = 1;
  if (isNaN(limit) || limit < 1) limit = config.pagination.defaultPageSize;
  if (limit > config.pagination.maxPageSize) limit = config.pagination.maxPageSize;

  const skip = (page - 1) * limit;

  return { page, limit, skip };
};

/**
 * Builds pagination metadata for API responses.
 * @param {number} total - Total count of records
 * @param {number} page - Current page number
 * @param {number} limit - Items per page
 * @returns {{ page, limit, total, totalPages }}
 */
const buildPaginationMeta = (total, page, limit) => ({
  page,
  limit,
  total,
  totalPages: Math.ceil(total / limit),
});

module.exports = { parsePagination, buildPaginationMeta };

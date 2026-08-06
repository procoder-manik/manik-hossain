/**
 * Normalize ?page= & ?limit= query params.
 * Returns a plain object for Mongoose `.skip()` / `.limit()`.
 */
const paginate = ({ page, limit }) => {
  const p = Math.max(parseInt(page, 10) || 1, 1);
  const l = Math.min(Math.max(parseInt(limit, 10) || 20, 1), 100);
  return { skip: (p - 1) * l, limit: l, page: p };
};

module.exports = { paginate };

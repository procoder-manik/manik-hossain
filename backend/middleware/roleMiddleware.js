/**
 * Role-based access control. Use AFTER the `protect` middleware so
 * req.user exists. Pass one or more allowed roles:
 *
 *   router.post('/', protect, requireRole('admin', 'editor'), create)
 */
const requireRole = (...roles) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ success: false, message: 'Not authorized' });
  }
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: `Access denied — requires role: ${roles.join(' or ')}`,
    });
  }
  next();
};

module.exports = { requireRole };

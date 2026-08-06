const User = require('../models/User');
const { signToken, verifyToken } = require('../utils/jwt');

/** POST /api/auth/register — create an account (always role editor unless admin). */
const register = async (req, res) => {
  const { name, email, password, role } = req.body;

  const exists = await User.findOne({ email });
  if (exists) {
    return res.status(409).json({ success: false, message: 'An account with this email already exists' });
  }

  // Public self-registration never escalates to admin
  const safeRole = req.user && req.user.role === 'admin' && role ? role : 'editor';
  const user = await User.create({ name, email, password, role: safeRole });

  const token = signToken({ id: user._id, role: user.role });
  res.status(201).json({ success: true, message: 'Account created', token, user: user.toSafeJSON() });
};

/** POST /api/auth/login — email + password -> { token, user }. */
const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }

  const token = signToken({ id: user._id, role: user.role });
  res.json({ success: true, message: 'Logged in', token, user: user.toSafeJSON() });
};

/** POST /api/auth/logout — stateless JWT; client just discards the token. */
const logout = (req, res) => {
  res.json({ success: true, message: 'Logged out' });
};

/** GET /api/auth/profile (protected) */
const getProfile = (req, res) => {
  res.json({ success: true, data: req.user.toSafeJSON() });
};

/** PUT /api/auth/profile (protected) — update name/bio/avatar and/or password. */
const updateProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  const { name, bio, avatar, currentPassword, newPassword } = req.body;

  if (name !== undefined) user.name = name;
  if (bio !== undefined) user.bio = bio;
  if (avatar !== undefined) user.avatar = avatar;

  if (newPassword) {
    if (!currentPassword) {
      return res.status(400).json({ success: false, message: 'Current password is required to change password' });
    }
    const fresh = await User.findById(user._id).select('+password');
    if (!(await fresh.matchPassword(currentPassword))) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect' });
    }
    user.password = newPassword;
  }

  await user.save();
  res.json({ success: true, message: 'Profile updated', user: user.toSafeJSON() });
};

/** POST /api/auth/refresh-token — exchange a still-valid token for a fresh one. */
const refreshToken = async (req, res) => {
  const { token } = req.body;
  if (!token) return res.status(400).json({ success: false, message: 'Token is required' });

  try {
    const decoded = verifyToken(token);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ success: false, message: 'User not found' });
    const fresh = signToken({ id: user._id, role: user.role });
    res.json({ success: true, token: fresh });
  } catch {
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
};

module.exports = { register, login, logout, getProfile, updateProfile, refreshToken };

const User = require('../models/User');
const { paginate } = require('../utils/paginate');

/** GET /api/users (admin) — paginated list with search. */
const getUsers = async (req, res) => {
  const { skip, limit, page } = paginate({ page: req.query.page, limit: req.query.limit });
  const query = {};
  if (req.query.role) query.role = req.query.role;
  if (req.query.q) {
    query.$or = [
      { name: { $regex: req.query.q, $options: 'i' } },
      { email: { $regex: req.query.q, $options: 'i' } },
    ];
  }

  const [data, total] = await Promise.all([
    User.find(query).select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    User.countDocuments(query),
  ]);

  res.json({ success: true, data, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
};

/** GET /api/users/:id (admin) */
const getUser = async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  res.json({ success: true, data: user });
};

/** POST /api/users (admin) — create a user with any role. */
const createUser = async (req, res) => {
  const { name, email, password, role = 'editor', avatar, bio } = req.body;
  const exists = await User.findOne({ email });
  if (exists) {
    return res.status(409).json({ success: false, message: 'An account with this email already exists' });
  }
  const user = await User.create({ name, email, password, role, avatar, bio });
  res.status(201).json({ success: true, message: 'User created', data: user.toSafeJSON() });
};

/** PUT /api/users/:id (admin) */
const updateUser = async (req, res) => {
  const { name, email, role, avatar, bio, password } = req.body;
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });

  if (name !== undefined) user.name = name;
  if (email !== undefined) user.email = email;
  if (role !== undefined) user.role = role;
  if (avatar !== undefined) user.avatar = avatar;
  if (bio !== undefined) user.bio = bio;
  if (password) user.password = password;

  await user.save();
  res.json({ success: true, message: 'User updated', data: user.toSafeJSON() });
};

/** DELETE /api/users/:id (admin) — never allow deleting yourself. */
const deleteUser = async (req, res) => {
  if (req.params.id === String(req.user._id)) {
    return res.status(400).json({ success: false, message: 'You cannot delete your own account' });
  }
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  res.json({ success: true, message: 'User deleted' });
};

/** PUT /api/users/:id/role (admin) */
const changeRole = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { role: req.body.role }, { new: true }).select('-password');
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  res.json({ success: true, message: `Role changed to ${user.role}`, data: user });
};

module.exports = { getUsers, getUser, createUser, updateUser, deleteUser, changeRole };

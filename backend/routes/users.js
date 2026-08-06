const express = require('express');
const router = express.Router();
const {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
  changeRole,
} = require('../controllers/userController');
const { validate, userSchema, updateUserSchema, changeRoleSchema } = require('../utils/validators');
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

// All user management routes are admin-only
router.use(protect, requireRole('admin'));

router.route('/').get(getUsers).post(validate(userSchema), createUser);

router
  .route('/:id')
  .get(getUser)
  .put(validate(updateUserSchema), updateUser)
  .delete(deleteUser);

router.put('/:id/role', validate(changeRoleSchema), changeRole);

module.exports = router;

const express = require('express');
const router = express.Router();
const {
  getProjects,
  getProject,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
} = require('../controllers/projectController');
const { validate, projectSchema } = require('../utils/validators');
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

router
  .route('/')
  .get(getProjects)
  .post(protect, requireRole('admin', 'editor'), validate(projectSchema), createProject);

// slug route must be registered before /:id
router.get('/slug/:slug', getProjectBySlug);

router
  .route('/:id')
  .get(getProject)
  .put(protect, requireRole('admin', 'editor'), validate(projectSchema), updateProject)
  .delete(protect, requireRole('admin'), deleteProject);

module.exports = router;

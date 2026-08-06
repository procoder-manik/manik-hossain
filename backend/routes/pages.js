const express = require('express');
const router = express.Router();
const { getPages, getPage, getPageBySlug, createPage, updatePage, deletePage } = require('../controllers/pageController');
const { validate, pageSchema } = require('../utils/validators');
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

router
  .route('/')
  .get(getPages)
  .post(protect, requireRole('admin', 'editor'), validate(pageSchema), createPage);

router.get('/slug/:slug', getPageBySlug);

router
  .route('/:id')
  .get(getPage)
  .put(protect, requireRole('admin', 'editor'), validate(pageSchema), updatePage)
  .delete(protect, requireRole('admin'), deletePage);

module.exports = router;

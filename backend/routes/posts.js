const express = require('express');
const router = express.Router();
const { getPosts, getPost, getPostBySlug, createPost, updatePost, deletePost } = require('../controllers/postController');
const { validate, postSchema } = require('../utils/validators');
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

router
  .route('/')
  .get(getPosts)
  .post(protect, requireRole('admin', 'editor'), validate(postSchema), createPost);

router.get('/slug/:slug', getPostBySlug);

router
  .route('/:id')
  .get(getPost)
  .put(protect, requireRole('admin', 'editor'), validate(postSchema), updatePost)
  .delete(protect, requireRole('admin'), deletePost);

module.exports = router;

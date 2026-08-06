const express = require('express');
const router = express.Router();
const {
  uploadMedia,
  getMedia,
  getMediaById,
  updateMedia,
  deleteMedia,
} = require('../controllers/mediaController');
const upload = require('../middleware/uploadMiddleware');
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

// Any authenticated user (admin, editor, viewer) can browse the library,
// but only admins/editors can upload / mutate files.
router.get('/', protect, getMedia);
router.post('/upload', protect, requireRole('admin', 'editor'), upload.array('images', 12), uploadMedia);

router.get('/:id', protect, getMediaById);
router.put('/:id', protect, requireRole('admin', 'editor'), updateMedia);
router.delete('/:id', protect, requireRole('admin', 'editor'), deleteMedia);

module.exports = router;

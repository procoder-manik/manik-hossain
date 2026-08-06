const express = require('express');
const router = express.Router();
const { getSettings, getSeoSettings, updateSettings, updateSeoSettings } = require('../controllers/settingsController');
const { validate, settingsSchema } = require('../utils/validators');
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

router.get('/', getSettings);
router.put('/', protect, requireRole('admin'), validate(settingsSchema), updateSettings);

router.get('/seo', getSeoSettings);
router.post('/seo', protect, requireRole('admin'), updateSeoSettings);

module.exports = router;

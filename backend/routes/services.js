const express = require('express');
const router = express.Router();
const {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
  addTier,
  removeTier,
} = require('../controllers/serviceController');
const { validate, serviceSchema, addTierSchema } = require('../utils/validators');
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

router
  .route('/')
  .get(getServices)
  .post(protect, requireRole('admin'), validate(serviceSchema), createService);

router
  .route('/:id')
  .get(getService)
  .put(protect, requireRole('admin'), validate(serviceSchema), updateService)
  .delete(protect, requireRole('admin'), deleteService);

router.post('/:id/tiers', protect, requireRole('admin'), validate(addTierSchema), addTier);
router.delete('/:id/tiers/:tierId', protect, requireRole('admin'), removeTier);

module.exports = router;

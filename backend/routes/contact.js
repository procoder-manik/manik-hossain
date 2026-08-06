const express = require('express');
const router = express.Router();
const {
  submitContact,
  getMessages,
  getMessage,
  updateMessageStatus,
  deleteMessage,
} = require('../controllers/contactController');
const { validate, contactSchema, messageStatusSchema } = require('../utils/validators');
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

// Public form submission
router.post('/', validate(contactSchema), submitContact);

// Admin inbox
router.use(protect, requireRole('admin', 'editor'));
router.get('/messages', getMessages);
router.get('/messages/:id', getMessage);
router.put('/messages/:id', validate(messageStatusSchema), updateMessageStatus);
router.delete('/messages/:id', requireRole('admin'), deleteMessage);

module.exports = router;

const ContactMessage = require('../models/ContactMessage');
const Settings = require('../models/Settings');
const { paginate } = require('../utils/paginate');
const { sendMail } = require('../config/email');

/** POST /api/contact (public) — submit the contact form. */
const submitContact = async (req, res) => {
  const { name, email, phone, serviceType, message, newsletter } = req.body;

  const doc = await ContactMessage.create({
    name,
    email,
    phone,
    serviceType,
    message,
    newsletter: Boolean(newsletter),
    ip: req.ip || '',
    userAgent: req.get('user-agent') || '',
  });

  // Notify the site owner (best effort)
  const settings = await Settings.getOrCreate();
  const notifyTo = settings.emailConfig.fromEmail || settings.contactInfo.email;
  if (notifyTo) {
    await sendMail({
      to: notifyTo,
      subject: `New contact message from ${name}`,
      text: `Service: ${serviceType || 'General'}\nPhone: ${phone || '—'}\n\n${message}`,
    });
  }

  res.status(201).json({ success: true, message: 'Message sent — we will get back to you soon!', data: { id: doc._id } });
};

/** GET /api/contact/messages (admin) — inbox with filters. */
const getMessages = async (req, res) => {
  const { skip, limit, page } = paginate({ page: req.query.page, limit: req.query.limit });
  const query = {};
  if (req.query.status) query.status = req.query.status;
  if (req.query.q) {
    query.$or = [
      { name: { $regex: req.query.q, $options: 'i' } },
      { email: { $regex: req.query.q, $options: 'i' } },
    ];
  }

  const [data, total] = await Promise.all([
    ContactMessage.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    ContactMessage.countDocuments(query),
  ]);

  res.json({ success: true, data, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
};

/** GET /api/contact/messages/:id (admin) */
const getMessage = async (req, res) => {
  const msg = await ContactMessage.findById(req.params.id);
  if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
  res.json({ success: true, data: msg });
};

/** PUT /api/contact/messages/:id (admin) — mark read / archive. */
const updateMessageStatus = async (req, res) => {
  const msg = await ContactMessage.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
  res.json({ success: true, message: `Message marked as ${msg.status}`, data: msg });
};

/** DELETE /api/contact/messages/:id (admin) */
const deleteMessage = async (req, res) => {
  const msg = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
  res.json({ success: true, message: 'Message deleted' });
};

module.exports = { submitContact, getMessages, getMessage, updateMessageStatus, deleteMessage };

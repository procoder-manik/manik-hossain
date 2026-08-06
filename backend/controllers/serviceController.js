const Service = require('../models/Service');

/** GET /api/services — active services by default, all for admins/editors. */
const getServices = async (req, res) => {
  const query = {};
  if (req.query.status) query.status = req.query.status;
  else if (!req.user || req.user.role === 'viewer') query.status = 'active';
  if (req.query.category) query.category = req.query.category;

  const data = await Service.find(query).sort({ createdAt: 1 });
  res.json({ success: true, data });
};

/** GET /api/services/:id */
const getService = async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) return res.status(404).json({ success: false, message: 'Service not found' });
  if (service.status === 'inactive' && (!req.user || req.user.role === 'viewer')) {
    return res.status(404).json({ success: false, message: 'Service not found' });
  }
  res.json({ success: true, data: service });
};

/** POST /api/services (admin) */
const createService = async (req, res) => {
  const service = await Service.create(req.body);
  res.status(201).json({ success: true, message: 'Service created', data: service });
};

/** PUT /api/services/:id (admin) */
const updateService = async (req, res) => {
  const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!service) return res.status(404).json({ success: false, message: 'Service not found' });
  res.json({ success: true, message: 'Service updated', data: service });
};

/** DELETE /api/services/:id (admin) */
const deleteService = async (req, res) => {
  const service = await Service.findByIdAndDelete(req.params.id);
  if (!service) return res.status(404).json({ success: false, message: 'Service not found' });
  res.json({ success: true, message: 'Service deleted' });
};

/** POST /api/services/:id/tiers (admin) — push a pricing tier. */
const addTier = async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) return res.status(404).json({ success: false, message: 'Service not found' });
  service.tiers.push(req.body.tier);
  await service.save();
  res.status(201).json({ success: true, message: 'Tier added', data: service });
};

/** DELETE /api/services/:id/tiers/:tierId (admin) */
const removeTier = async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) return res.status(404).json({ success: false, message: 'Service not found' });
  service.tiers.pull(req.params.tierId);
  await service.save();
  res.json({ success: true, message: 'Tier removed', data: service });
};

module.exports = { getServices, getService, createService, updateService, deleteService, addTier, removeTier };

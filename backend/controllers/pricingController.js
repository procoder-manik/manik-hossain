const Service = require('../models/Service');

/**
 * GET /api/pricing (public)
 * Aggregates active services with their tiers, grouped by category —
 * the Pricing page renders straight from this shape.
 */
const getPricing = async (req, res) => {
  const services = await Service.find({ status: 'active' }).sort({ createdAt: 1 }).lean();

  const grouped = {};
  for (const service of services) {
    const key = service.category || 'Other';
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push({
      _id: service._id,
      name: service.name,
      slug: service.slug,
      description: service.description,
      relatedCMS: service.relatedCMS,
      tiers: service.tiers,
    });
  }

  res.json({ success: true, data: grouped });
};

/**
 * PUT /api/pricing (admin)
 * Convenience bulk updater. Body: { services: [{ id, tiers: [...] }] }
 */
const updatePricing = async (req, res) => {
  const services = req.body.services || [];
  if (!services.length) {
    return res.status(400).json({ success: false, message: 'Provide at least one service: { services: [{ id, tiers }] }' });
  }

  const results = [];
  for (const item of services) {
    if (!item.id) continue;
    const updated = await Service.findByIdAndUpdate(
      item.id,
      { tiers: item.tiers },
      { new: true, runValidators: true }
    );
    if (updated) results.push({ id: updated._id, tiers: updated.tiers });
  }

  res.json({ success: true, message: `${results.length} service(s) updated`, data: results });
};

module.exports = { getPricing, updatePricing };

const mongoose = require('mongoose');
const { slugifyText, uniqueSlug } = require('../utils/slugify');

const tierSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // Basic / Professional / Enterprise
    price: { type: Number, default: 0 },
    currency: { type: String, default: 'USD' },
    features: { type: [String], default: [] },
    deliverables: { type: [String], default: [] },
    timeline: { type: String, default: '' },
    description: { type: String, default: '' },
  },
  { _id: true }
);

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    category: { type: String, default: 'Web Development' },
    description: { type: String, default: '' },
    longDescription: { type: String, default: '' },
    image: { type: String, default: '' },
    tiers: { type: [tierSchema], default: [] },
    relatedCMS: { type: String, default: '' },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  },
  { timestamps: true }
);

serviceSchema.pre('validate', async function () {
  if (this.name && !this.slug) {
    this.slug = await uniqueSlug(this.constructor, this.name, this._id);
  }
});

serviceSchema.index({ category: 1, status: 1 });

module.exports = mongoose.model('Service', serviceSchema);

const mongoose = require('mongoose');
const { slugifyText, uniqueSlug } = require('../utils/slugify');

const imageSchema = new mongoose.Schema(
  {
    filename: String,
    url: String,
    altText: String,
    order: Number,
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    shortDescription: { type: String, default: '' },
    description: { type: String, default: '' },
    images: [imageSchema],
    techStack: { type: [String], default: [] },
    cmsUsed: { type: String, default: 'Custom' },
    devices: { type: [String], default: ['Desktop', 'Tablet', 'Mobile'] },
    projectUrl: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    category: { type: String, default: 'Web Development' },
    status: { type: String, enum: ['draft', 'published', 'archived'], default: 'draft' },
    featured: { type: Boolean, default: false },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

// Auto-generate slug from title (unless explicitly provided)
projectSchema.pre('validate', async function () {
  if (this.title && !this.slug) {
    this.slug = await uniqueSlug(this.constructor, this.title, this._id);
  }
});

projectSchema.index({ status: 1, featured: 1, createdAt: -1 });

module.exports = mongoose.model('Project', projectSchema);

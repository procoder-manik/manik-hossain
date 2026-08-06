const mongoose = require('mongoose');
const { slugifyText, uniqueSlug } = require('../utils/slugify');

const pageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    content: { type: String, default: '' },
    metaTitle: { type: String, default: '' },
    metaDescription: { type: String, default: '' },
    metaKeywords: { type: [String], default: [] },
    featuredImage: { type: String, default: '' },
    template: { type: String, default: 'blank' }, // blank | service | about | contact | home
    status: { type: String, enum: ['draft', 'published', 'scheduled'], default: 'draft' },
    publishedAt: { type: Date, default: null },
    scheduledFor: { type: Date, default: null },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

pageSchema.pre('validate', async function () {
  if (this.title && !this.slug) {
    this.slug = await uniqueSlug(this.constructor, this.title, this._id);
  }
});

module.exports = mongoose.model('Page', pageSchema);

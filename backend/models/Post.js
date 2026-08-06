const mongoose = require('mongoose');
const { slugifyText, uniqueSlug } = require('../utils/slugify');

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    content: { type: String, default: '' },
    excerpt: { type: String, default: '' },
    featuredImage: { type: String, default: '' },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    category: { type: String, default: 'General' },
    tags: { type: [String], default: [] },
    metaTitle: { type: String, default: '' },
    metaDescription: { type: String, default: '' },
    status: { type: String, enum: ['draft', 'published', 'scheduled'], default: 'draft' },
    publishedAt: { type: Date, default: null },
    scheduledFor: { type: Date, default: null },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

postSchema.pre('validate', async function () {
  if (this.title && !this.slug) {
    this.slug = await uniqueSlug(this.constructor, this.title, this._id);
  }
});

postSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model('Post', postSchema);

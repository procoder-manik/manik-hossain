const slugify = require('slugify');

/**
 * URL-safe slug, e.g. "My Cool Project!" -> "my-cool-project".
 * `strict` strips out non-alphanumeric chars.
 */
const slugifyText = (text) =>
  slugify(String(text || ''), { lower: true, strict: true, trim: true });

/** Uniquify a slug against a Mongoose model's `slug` field. */
const uniqueSlug = async (Model, text, currentId = null) => {
  const base = slugifyText(text) || 'untitled';
  let slug = base;
  let n = 2;
  // Keep trying "base", "base-2", "base-3" ... until one is free
  while (true) {
    const query = { slug };
    if (currentId) query._id = { $ne: currentId };
    const existing = await Model.findOne(query).select('_id').lean();
    if (!existing) return slug;
    slug = `${base}-${n++}`;
  }
};

module.exports = { slugifyText, uniqueSlug };

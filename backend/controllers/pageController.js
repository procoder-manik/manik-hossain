const Page = require('../models/Page');

/** GET /api/pages — published pages for the public, all for editors/admins. */
const getPages = async (req, res) => {
  const query = {};
  if (req.query.status) query.status = req.query.status;
  else if (!req.user || req.user.role === 'viewer') query.status = 'published';

  const data = await Page.find(query).sort({ createdAt: 1 });
  res.json({ success: true, data });
};

/** GET /api/pages/:id */
const getPage = async (req, res) => {
  const page = await Page.findById(req.params.id);
  if (!page) return res.status(404).json({ success: false, message: 'Page not found' });
  if (page.status !== 'published' && (!req.user || req.user.role === 'viewer')) {
    return res.status(404).json({ success: false, message: 'Page not found' });
  }
  res.json({ success: true, data: page });
};

/** GET /api/pages/slug/:slug */
const getPageBySlug = async (req, res) => {
  const page = await Page.findOne({ slug: req.params.slug });
  if (!page) return res.status(404).json({ success: false, message: 'Page not found' });
  if (page.status !== 'published' && (!req.user || req.user.role === 'viewer')) {
    return res.status(404).json({ success: false, message: 'Page not found' });
  }
  res.json({ success: true, data: page });
};

/** POST /api/pages (admin/editor) */
const createPage = async (req, res) => {
  const { title, ...rest } = req.body;
  const page = await Page.create({ ...rest, title, author: req.user._id });
  res.status(201).json({ success: true, message: 'Page created', data: page });
};

/** PUT /api/pages/:id (admin/editor) */
const updatePage = async (req, res) => {
  const page = await Page.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!page) return res.status(404).json({ success: false, message: 'Page not found' });
  res.json({ success: true, message: 'Page updated', data: page });
};

/** DELETE /api/pages/:id (admin) */
const deletePage = async (req, res) => {
  const page = await Page.findByIdAndDelete(req.params.id);
  if (!page) return res.status(404).json({ success: false, message: 'Page not found' });
  res.json({ success: true, message: 'Page deleted' });
};

module.exports = { getPages, getPage, getPageBySlug, createPage, updatePage, deletePage };

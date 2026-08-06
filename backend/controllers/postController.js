const Post = require('../models/Post');
const { paginate } = require('../utils/paginate');

/** GET /api/posts — paginated, filterable by status/category/tag/search. */
const getPosts = async (req, res) => {
  const { skip, limit, page } = paginate({ page: req.query.page, limit: req.query.limit });
  const query = {};

  if (req.query.status) query.status = req.query.status;
  else if (!req.user || req.user.role === 'viewer') query.status = 'published';

  if (req.query.category) query.category = req.query.category;
  if (req.query.tag) query.tags = req.query.tag;

  if (req.query.q) {
    query.$or = [
      { title: { $regex: req.query.q, $options: 'i' } },
      { excerpt: { $regex: req.query.q, $options: 'i' } },
    ];
  }

  const [data, total] = await Promise.all([
    Post.find(query)
      .populate('author', 'name email avatar')
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Post.countDocuments(query),
  ]);

  res.json({ success: true, data, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
};

/** GET /api/posts/:id */
const getPost = async (req, res) => {
  const post = await Post.findById(req.params.id).populate('author', 'name email avatar');
  if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
  if (post.status !== 'published' && (!req.user || req.user.role === 'viewer')) {
    return res.status(404).json({ success: false, message: 'Post not found' });
  }
  res.json({ success: true, data: post });
};

/** GET /api/posts/slug/:slug — public read, bumps the view counter. */
const getPostBySlug = async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug }).populate('author', 'name email avatar');
  if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
  if (post.status !== 'published' && (!req.user || req.user.role === 'viewer')) {
    return res.status(404).json({ success: false, message: 'Post not found' });
  }
  if (!req.user) await Post.findByIdAndUpdate(post._id, { $inc: { views: 1 } });
  res.json({ success: true, data: post });
};

/** POST /api/posts (admin/editor) */
const createPost = async (req, res) => {
  const { title, ...rest } = req.body;
  const post = await Post.create({ ...rest, title, author: req.user._id });
  res.status(201).json({ success: true, message: 'Post created', data: post });
};

/** PUT /api/posts/:id (admin/editor) */
const updatePost = async (req, res) => {
  const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
  res.json({ success: true, message: 'Post updated', data: post });
};

/** DELETE /api/posts/:id (admin) */
const deletePost = async (req, res) => {
  const post = await Post.findByIdAndDelete(req.params.id);
  if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
  res.json({ success: true, message: 'Post deleted' });
};

module.exports = { getPosts, getPost, getPostBySlug, createPost, updatePost, deletePost };

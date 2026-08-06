const Project = require('../models/Project');
const { paginate } = require('../utils/paginate');

const MANAGER_ROLES = ['admin', 'editor'];

/** Build the MongoDB filter from query params (public vs. authed). */
const buildQuery = (req) => {
  const query = {};

  // Status: public visitors only ever see published projects
  if (req.query.status) {
    query.status = req.query.status;
  } else if (!req.user || !MANAGER_ROLES.includes(req.user.role)) {
    query.status = 'published';
  }

  if (req.query.category) query.category = req.query.category;
  if (req.query.cmsUsed) query.cmsUsed = req.query.cmsUsed;
  if (req.query.featured === 'true') query.featured = true;

  if (req.query.q) {
    query.$or = [
      { title: { $regex: req.query.q, $options: 'i' } },
      { shortDescription: { $regex: req.query.q, $options: 'i' } },
      { techStack: { $regex: req.query.q, $options: 'i' } },
    ];
  }
  return query;
};

/** GET /api/projects — paginated, filterable list. */
const getProjects = async (req, res) => {
  const { skip, limit, page } = paginate({ page: req.query.page, limit: req.query.limit });
  const query = buildQuery(req);

  const [data, total] = await Promise.all([
    Project.find(query).sort({ featured: -1, createdAt: -1 }).skip(skip).limit(limit).lean(),
    Project.countDocuments(query),
  ]);

  res.json({
    success: true,
    data,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
};

/** Can this request view a non-published project? */
const canView = (req, project) =>
  project.status === 'published' || Boolean(req.user && MANAGER_ROLES.includes(req.user.role));

/** GET /api/projects/:id */
const getProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project || !canView(req, project)) {
    return res.status(404).json({ success: false, message: 'Project not found' });
  }
  res.json({ success: true, data: project });
};

/** GET /api/projects/slug/:slug */
const getProjectBySlug = async (req, res) => {
  const project = await Project.findOne({ slug: req.params.slug });
  if (!project || !canView(req, project)) {
    return res.status(404).json({ success: false, message: 'Project not found' });
  }
  res.json({ success: true, data: project });
};

/** POST /api/projects (admin/editor) */
const createProject = async (req, res) => {
  const { title, ...rest } = req.body;
  const project = await Project.create({ ...rest, title, createdBy: req.user._id });
  res.status(201).json({ success: true, message: 'Project created', data: project });
};

/** PUT /api/projects/:id (admin/editor) */
const updateProject = async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
  res.json({ success: true, message: 'Project updated', data: project });
};

/** DELETE /api/projects/:id (admin) */
const deleteProject = async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
  res.json({ success: true, message: 'Project deleted' });
};

module.exports = { getProjects, getProject, getProjectBySlug, createProject, updateProject, deleteProject };

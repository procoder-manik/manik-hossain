const Joi = require('joi');

const ROLES = ['admin', 'editor', 'viewer'];

// ------------------------------------------------------------------
// Auth
// ------------------------------------------------------------------
const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(80).required(),
  email: Joi.string().trim().email().required(),
  password: Joi.string().min(6).max(128).required(),
  role: Joi.string().valid(...ROLES),
});

const loginSchema = Joi.object({
  email: Joi.string().trim().email().required(),
  password: Joi.string().required(),
});

const updateProfileSchema = Joi.object({
  name: Joi.string().trim().min(2).max(80),
  bio: Joi.string().max(500).allow(''),
  avatar: Joi.string().max(500).allow(''),
  currentPassword: Joi.string().min(6),
  newPassword: Joi.string().min(6).max(128),
}).and('currentPassword', 'newPassword');

// ------------------------------------------------------------------
// Projects
// ------------------------------------------------------------------
const projectSchema = Joi.object({
  title: Joi.string().trim().min(2).max(150).required(),
  shortDescription: Joi.string().max(500).allow('', null),
  description: Joi.string().allow('', null),
  images: Joi.array().items(
    Joi.object({
      filename: Joi.string().allow('', null),
      url: Joi.string().allow('', null),
      altText: Joi.string().allow('', null),
      order: Joi.number(),
    })
  ),
  techStack: Joi.array().items(Joi.string()).default([]),
  cmsUsed: Joi.string().allow('', null),
  devices: Joi.array().items(Joi.string()).default([]),
  projectUrl: Joi.string().allow('', null),
  githubUrl: Joi.string().allow('', null),
  category: Joi.string().allow('', null),
  status: Joi.string().valid('draft', 'published', 'archived'),
  featured: Joi.boolean(),
});

// ------------------------------------------------------------------
// Services (tiers included)
// ------------------------------------------------------------------
const tierSchema = Joi.object({
  name: Joi.string().trim().max(80).required(),
  price: Joi.number().min(0).allow(null),
  currency: Joi.string().max(8).default('USD'),
  features: Joi.array().items(Joi.string()),
  deliverables: Joi.array().items(Joi.string()),
  timeline: Joi.string().allow('', null),
  description: Joi.string().allow('', null),
});

const serviceSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).required(),
  category: Joi.string().allow('', null),
  description: Joi.string().allow('', null),
  longDescription: Joi.string().allow('', null),
  image: Joi.string().allow('', null),
  tiers: Joi.array().items(tierSchema),
  relatedCMS: Joi.string().allow('', null),
  status: Joi.string().valid('active', 'inactive'),
});

const addTierSchema = Joi.object({
  tier: tierSchema.required(),
});

// ------------------------------------------------------------------
// Pages / Posts
// ------------------------------------------------------------------
const pageSchema = Joi.object({
  title: Joi.string().trim().min(2).max(150).required(),
  slug: Joi.string().allow('', null),
  content: Joi.string().allow('', null),
  metaTitle: Joi.string().max(60).allow('', null),
  metaDescription: Joi.string().max(160).allow('', null),
  metaKeywords: Joi.array().items(Joi.string()),
  featuredImage: Joi.string().allow('', null),
  template: Joi.string().allow('', null),
  status: Joi.string().valid('draft', 'published', 'scheduled'),
  scheduledFor: Joi.date().allow(null),
});

const postSchema = Joi.object({
  title: Joi.string().trim().min(2).max(150).required(),
  slug: Joi.string().allow('', null),
  content: Joi.string().allow('', null),
  excerpt: Joi.string().max(400).allow('', null),
  featuredImage: Joi.string().allow('', null),
  category: Joi.string().allow('', null),
  tags: Joi.array().items(Joi.string()),
  metaTitle: Joi.string().max(60).allow('', null),
  metaDescription: Joi.string().max(160).allow('', null),
  status: Joi.string().valid('draft', 'published', 'scheduled'),
  scheduledFor: Joi.date().allow(null),
});

// ------------------------------------------------------------------
// Users
// ------------------------------------------------------------------
const userSchema = Joi.object({
  name: Joi.string().trim().min(2).max(80).required(),
  email: Joi.string().trim().email().required(),
  password: Joi.string().min(6).max(128).required(),
  role: Joi.string().valid(...ROLES),
  avatar: Joi.string().allow('', null),
  bio: Joi.string().allow('', null),
});

const updateUserSchema = Joi.object({
  name: Joi.string().trim().min(2).max(80),
  email: Joi.string().trim().email(),
  password: Joi.string().min(6).max(128).allow('', null),
  role: Joi.string().valid(...ROLES),
  avatar: Joi.string().allow('', null),
  bio: Joi.string().allow('', null),
});

const changeRoleSchema = Joi.object({
  role: Joi.string().valid(...ROLES).required(),
});

// ------------------------------------------------------------------
// Contact
// ------------------------------------------------------------------
const contactSchema = Joi.object({
  name: Joi.string().trim().min(2).max(80).required(),
  email: Joi.string().trim().email().required(),
  phone: Joi.string().allow('', null),
  serviceType: Joi.string().allow('', null),
  message: Joi.string().trim().min(10).max(5000).required(),
  newsletter: Joi.boolean(),
});

const messageStatusSchema = Joi.object({
  status: Joi.string().valid('new', 'read', 'archived').required(),
});

// ------------------------------------------------------------------
// Settings
// ------------------------------------------------------------------
const settingsSchema = Joi.object({
  siteTitle: Joi.string().allow('', null),
  tagline: Joi.string().allow('', null),
  logo: Joi.string().allow('', null),
  favicon: Joi.string().allow('', null),
  primaryColor: Joi.string().allow('', null),
  secondaryColor: Joi.string().allow('', null),
  font: Joi.string().allow('', null),
  description: Joi.string().allow('', null),
  keywords: Joi.array().items(Joi.string()),
  googleAnalyticsId: Joi.string().allow('', null),
  googleSearchConsoleId: Joi.string().allow('', null),
  socialLinks: Joi.object({
    twitter: Joi.string().allow('', null),
    linkedin: Joi.string().allow('', null),
    github: Joi.string().allow('', null),
    instagram: Joi.string().allow('', null),
    facebook: Joi.string().allow('', null),
    youtube: Joi.string().allow('', null),
  }),
  emailConfig: Joi.object({
    sendgridApiKey: Joi.string().allow('', null),
    fromEmail: Joi.string().allow('', null),
    fromName: Joi.string().allow('', null),
  }),
  contactInfo: Joi.object({
    email: Joi.string().allow('', null),
    phone: Joi.string().allow('', null),
    address: Joi.string().allow('', null),
  }),
});

// ------------------------------------------------------------------
// Helpers — run a schema against req.body, return error or value
// ------------------------------------------------------------------
const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
  if (error) {
    const errors = error.details.map((d) => ({ field: d.path.join('.'), message: d.message }));
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }
  req.body = value;
  next();
};

module.exports = {
  registerSchema,
  loginSchema,
  updateProfileSchema,
  projectSchema,
  serviceSchema,
  addTierSchema,
  pageSchema,
  postSchema,
  userSchema,
  updateUserSchema,
  changeRoleSchema,
  contactSchema,
  messageStatusSchema,
  settingsSchema,
  validate,
};

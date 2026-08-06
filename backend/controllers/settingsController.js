const Settings = require('../models/Settings');

/** GET /api/settings (public) — safe fields only, never the SendGrid key. */
const getSettings = async (req, res) => {
  const settings = await Settings.getOrCreate();
  const doc = settings.toObject();
  if (doc.emailConfig) delete doc.emailConfig.sendgridApiKey;
  res.json({ success: true, data: doc });
};

/** GET /api/settings/seo (public) */
const getSeoSettings = async (req, res) => {
  const settings = await Settings.getOrCreate();
  res.json({
    success: true,
    data: {
      siteTitle: settings.siteTitle,
      description: settings.description,
      keywords: settings.keywords,
      googleAnalyticsId: settings.googleAnalyticsId,
      googleSearchConsoleId: settings.googleSearchConsoleId,
    },
  });
};

/** PUT /api/settings (admin) — shallow merge; nested objects merged deeply. */
const updateSettings = async (req, res) => {
  const settings = await Settings.getOrCreate();

  for (const [key, value] of Object.entries(req.body)) {
    if (value && typeof value === 'object' && !Array.isArray(value) && settings[key] && typeof settings[key] === 'object') {
      Object.assign(settings[key], value); // merge nested: socialLinks, emailConfig, contactInfo
    } else {
      settings[key] = value;
    }
  }

  await settings.save();
  const doc = settings.toObject();
  if (doc.emailConfig) delete doc.emailConfig.sendgridApiKey;
  res.json({ success: true, message: 'Settings saved', data: doc });
};

/** POST /api/settings/seo (admin) */
const updateSeoSettings = async (req, res) => {
  const settings = await Settings.getOrCreate();
  const { siteTitle, description, keywords, googleAnalyticsId, googleSearchConsoleId } = req.body;
  if (siteTitle !== undefined) settings.siteTitle = siteTitle;
  if (description !== undefined) settings.description = description;
  if (keywords !== undefined) settings.keywords = keywords;
  if (googleAnalyticsId !== undefined) settings.googleAnalyticsId = googleAnalyticsId;
  if (googleSearchConsoleId !== undefined) settings.googleSearchConsoleId = googleSearchConsoleId;
  await settings.save();
  res.json({ success: true, message: 'SEO settings saved', data: settings });
};

module.exports = { getSettings, getSeoSettings, updateSettings, updateSeoSettings };

const mongoose = require('mongoose');

// Singleton document — the app always works against the first row.
const settingsSchema = new mongoose.Schema(
  {
    siteTitle: { type: String, default: 'Manik Web Agency' },
    tagline: { type: String, default: 'Modern web development that grows your business' },
    logo: { type: String, default: '' },
    favicon: { type: String, default: '' },
    primaryColor: { type: String, default: '#6d28d9' },
    secondaryColor: { type: String, default: '#0ea5e9' },
    font: { type: String, default: 'Inter' },
    description: { type: String, default: '' },
    keywords: { type: [String], default: [] },
    googleAnalyticsId: { type: String, default: '' },
    googleSearchConsoleId: { type: String, default: '' },
    socialLinks: {
      twitter: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      github: { type: String, default: '' },
      instagram: { type: String, default: '' },
      facebook: { type: String, default: '' },
      youtube: { type: String, default: '' },
      fiverr: { type: String, default: '' },
      upwork: { type: String, default: '' },
    },
    emailConfig: {
      sendgridApiKey: { type: String, default: '' },
      fromEmail: { type: String, default: '' },
      fromName: { type: String, default: '' },
    },
    contactInfo: {
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
      address: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

/** Get the singleton settings document, creating it with defaults if needed. */
settingsSchema.statics.getOrCreate = async function () {
  let settings = await this.findOne().sort({ createdAt: 1 });
  if (!settings) settings = await this.create({});
  return settings;
};

module.exports = mongoose.model('Settings', settingsSchema);

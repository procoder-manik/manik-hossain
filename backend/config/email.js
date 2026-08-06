const nodemailer = require('nodemailer');

/**
 * Nodemailer transport built from env vars (SendGrid / SMTP).
 * When no EMAIL_USER is configured we fall back to logging the
 * message to the console so the app works out of the box.
 */
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.sendgrid.net',
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const isConfigured = Boolean(process.env.EMAIL_USER && process.env.EMAIL_PASS);

const sendMail = async ({ to, subject, text = '', html = '' }) => {
  if (!isConfigured) {
    console.log(`\n[EMAIL - console fallback]`);
    console.log(`  To:      ${to}`);
    console.log(`  Subject: ${subject}`);
    console.log(`  Body:    ${text || html.slice(0, 200)}\n`);
    return { success: true, skipped: true };
  }

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || '"Manik Agency" <hello@example.com>',
      to,
      subject,
      text,
      html: html || text,
    });
    return { success: true };
  } catch (error) {
    console.error('Email send failed:', error.message);
    return { success: false, error: error.message };
  }
};

module.exports = { sendMail, transporter, isConfigured };

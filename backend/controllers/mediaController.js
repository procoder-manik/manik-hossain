const fs = require('fs');
const path = require('path');
const Media = require('../models/Media');
const { paginate } = require('../utils/paginate');

const uploadDir = path.join(__dirname, '..', 'uploads');

/** POST /api/media/upload (authed) — handled by multer middleware, saves docs. */
const uploadMedia = async (req, res) => {
  const files = req.files || [];
  if (!files.length) {
    return res.status(400).json({ success: false, message: 'No files uploaded' });
  }

  const docs = files.map((file) => ({
    filename: file.filename,
    originalName: file.originalname,
    url: `/uploads/${file.filename}`,
    size: file.size,
    mimeType: file.mimetype,
    uploadedBy: req.user._id,
  }));

  const created = await Media.insertMany(docs);
  res.status(201).json({ success: true, message: `${created.length} file(s) uploaded`, data: created });
};

/** GET /api/media (authed) — paginated media library with search. */
const getMedia = async (req, res) => {
  const { skip, limit, page } = paginate({ page: req.query.page, limit: req.query.limit });
  const query = {};
  if (req.query.q) {
    query.$or = [
      { originalName: { $regex: req.query.q, $options: 'i' } },
      { altText: { $regex: req.query.q, $options: 'i' } },
      { tags: { $regex: req.query.q, $options: 'i' } },
    ];
  }

  const [data, total] = await Promise.all([
    Media.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Media.countDocuments(query),
  ]);

  res.json({ success: true, data, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
};

/** GET /api/media/:id (authed) */
const getMediaById = async (req, res) => {
  const media = await Media.findById(req.params.id);
  if (!media) return res.status(404).json({ success: false, message: 'File not found' });
  res.json({ success: true, data: media });
};

/** PUT /api/media/:id (authed) — edit alt text, tags, original filename. */
const updateMedia = async (req, res) => {
  const media = await Media.findById(req.params.id);
  if (!media) return res.status(404).json({ success: false, message: 'File not found' });

  const { altText, tags, originalName } = req.body;
  if (altText !== undefined) media.altText = altText;
  if (tags !== undefined) media.tags = tags;
  if (originalName !== undefined) media.originalName = originalName;

  await media.save();
  res.json({ success: true, message: 'File updated', data: media });
};

/** DELETE /api/media/:id (authed) — remove DB row + physical file. */
const deleteMedia = async (req, res) => {
  const media = await Media.findById(req.params.id);
  if (!media) return res.status(404).json({ success: false, message: 'File not found' });

  // Delete the physical file if it exists under /uploads
  if (media.filename) {
    const filePath = path.join(uploadDir, media.filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }

  await media.deleteOne();
  res.json({ success: true, message: 'File deleted' });
};

module.exports = { uploadMedia, getMedia, getMediaById, updateMedia, deleteMedia };

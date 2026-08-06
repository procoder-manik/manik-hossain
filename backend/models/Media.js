const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema(
  {
    filename: { type: String, default: '' },
    originalName: { type: String, default: '' },
    // Public URL (local: /uploads/xyz.jpg). Swap the storage layer for
    // Cloudinary/S3 later — this field stays the same.
    url: { type: String, required: true },
    publicId: { type: String, default: '' },
    size: { type: Number, default: 0 }, // bytes
    mimeType: { type: String, default: '' },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    tags: { type: [String], default: [] },
    altText: { type: String, default: '' },
  },
  { timestamps: true }
);

mediaSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Media', mediaSchema);

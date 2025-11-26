const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema(
  {
    videoId: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    description: { type: String },
    thumbnailUrl: { type: String },
    publishedAt: { type: Date, index: true },
    channelTitle: { type: String },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Video', videoSchema);

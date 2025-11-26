const mongoose = require('mongoose');

const featuredVideoSchema = new mongoose.Schema(
  {
    videoId: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String },
    slot: { type: Number, required: true, min: 1, max: 4, index: true, unique: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FeaturedVideo', featuredVideoSchema);

const mongoose = require('mongoose');

const newsTickerSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
    isActive: { type: Boolean, default: true, index: true },
    priority: { type: Number, default: 1 }, // Higher number = higher priority
    expiresAt: { type: Date }, // Optional expiration date
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('NewsTicker', newsTickerSchema);

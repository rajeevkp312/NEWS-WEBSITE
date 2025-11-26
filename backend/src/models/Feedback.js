const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema(
  {
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    type: { type: String, enum: ['Bug Report', 'Feature Request', 'General', 'Complaint'], default: 'General' },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['Open', 'In Progress', 'Resolved', 'Closed'], default: 'Open', index: true },
    adminResponse: { type: String, trim: true }, // Admin can respond to feedback
  },
  { timestamps: true }
);

module.exports = mongoose.model('Feedback', feedbackSchema);

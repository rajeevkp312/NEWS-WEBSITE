const express = require('express');
const { body, validationResult } = require('express-validator');
const Feedback = require('../models/Feedback');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

// GET /api/v1/feedback/admin - admin: list all feedback
router.get('/admin', protect, admin, async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '10', 10);
  const skip = (page - 1) * limit;
  const { status, type } = req.query;

  const filter = {};
  if (status) filter.status = status;
  if (type) filter.type = type;

  const [items, total] = await Promise.all([
    Feedback.find(filter)
      .populate('author', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Feedback.countDocuments(filter),
  ]);

  res.json({
    data: items,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

// GET /api/v1/feedback/my - user's own feedback
router.get('/my', protect, async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '10', 10);
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Feedback.find({ author: req.user._id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Feedback.countDocuments({ author: req.user._id }),
  ]);

  res.json({
    data: items,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

// POST /api/v1/feedback - create feedback (protected)
router.post(
  '/',
  protect,
  [
    body('subject').notEmpty().withMessage('Subject is required'),
    body('message').notEmpty().withMessage('Message is required'),
    body('type').optional().isIn(['Bug Report', 'Feature Request', 'General', 'Complaint']),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { subject, message, type } = req.body;

    const feedback = new Feedback({
      subject,
      message,
      type: type || 'General',
      author: req.user._id,
    });

    await feedback.save();
    const populated = await Feedback.findById(feedback._id).populate('author', 'name');
    res.status(201).json(populated);
  }
);

// PUT /api/v1/feedback/:id - update feedback (user can update own, admin can update any)
router.put('/:id', protect, async (req, res) => {
  const feedback = await Feedback.findById(req.params.id);
  if (!feedback) return res.status(404).json({ message: 'Feedback not found' });

  // Check if user owns the feedback or is admin
  if (feedback.author.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
    return res.status(403).json({ message: 'Not authorized to update this feedback' });
  }

  const update = { ...req.body };
  // Only admin can change status and add admin response
  if (req.user.role !== 'Admin') {
    delete update.status;
    delete update.adminResponse;
  }

  const updated = await Feedback.findByIdAndUpdate(req.params.id, update, {
    new: true,
    runValidators: true,
  }).populate('author', 'name');

  res.json(updated);
});

// DELETE /api/v1/feedback/:id - delete feedback (user can delete own, admin can delete any)
router.delete('/:id', protect, async (req, res) => {
  const feedback = await Feedback.findById(req.params.id);
  if (!feedback) return res.status(404).json({ message: 'Feedback not found' });

  // Check if user owns the feedback or is admin
  if (feedback.author.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
    return res.status(403).json({ message: 'Not authorized to delete this feedback' });
  }

  await Feedback.findByIdAndDelete(req.params.id);
  res.json({ message: 'Feedback deleted' });
});

// PUT /api/v1/feedback/:id/respond - admin respond to feedback
router.put(
  '/:id/respond',
  protect,
  admin,
  [body('adminResponse').notEmpty().withMessage('Response is required')],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { adminResponse, status } = req.body;

    const updated = await Feedback.findByIdAndUpdate(
      req.params.id,
      { 
        adminResponse,
        status: status || 'In Progress'
      },
      { new: true }
    ).populate('author', 'name');

    if (!updated) return res.status(404).json({ message: 'Feedback not found' });
    res.json(updated);
  }
);

module.exports = router;

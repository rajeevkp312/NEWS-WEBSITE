const express = require('express');
const { body, validationResult } = require('express-validator');
const NewsTicker = require('../models/NewsTicker');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

// GET /api/v1/newsticker - public active news ticker items
router.get('/', async (req, res) => {
  const now = new Date();
  const items = await NewsTicker.find({
    isActive: true,
    $or: [
      { expiresAt: { $exists: false } },
      { expiresAt: null },
      { expiresAt: { $gt: now } }
    ]
  })
    .sort({ priority: -1, createdAt: -1 })
    .limit(10);

  res.json(items);
});

// GET /api/v1/newsticker/admin - admin: list all news ticker items
router.get('/admin', protect, admin, async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '10', 10);
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    NewsTicker.find({})
      .populate('author', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    NewsTicker.countDocuments({}),
  ]);

  res.json({
    data: items,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

// POST /api/v1/newsticker - admin: create news ticker item
router.post(
  '/',
  protect,
  admin,
  [
    body('text').notEmpty().withMessage('Text is required'),
    body('priority').optional().isInt({ min: 1, max: 10 }).withMessage('Priority must be between 1 and 10'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { text, priority, expiresAt } = req.body;

    const ticker = new NewsTicker({
      text,
      priority: priority || 1,
      expiresAt: expiresAt ? new Date(expiresAt) : null,
      author: req.user._id,
    });

    await ticker.save();
    const populated = await NewsTicker.findById(ticker._id).populate('author', 'name');
    res.status(201).json(populated);
  }
);

// PUT /api/v1/newsticker/:id - admin: update news ticker item
router.put('/:id', protect, admin, async (req, res) => {
  const update = { ...req.body };
  if (update.expiresAt) {
    update.expiresAt = new Date(update.expiresAt);
  }

  const updated = await NewsTicker.findByIdAndUpdate(
    req.params.id,
    update,
    { new: true, runValidators: true }
  ).populate('author', 'name');

  if (!updated) return res.status(404).json({ message: 'News ticker item not found' });
  res.json(updated);
});

// DELETE /api/v1/newsticker/:id - admin: delete news ticker item
router.delete('/:id', protect, admin, async (req, res) => {
  const deleted = await NewsTicker.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'News ticker item not found' });
  res.json({ message: 'News ticker item deleted' });
});

module.exports = router;

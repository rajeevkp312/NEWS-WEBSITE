const express = require('express');
const { body, validationResult } = require('express-validator');
const Review = require('../models/Review');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

// GET /api/v1/reviews - public approved reviews with pagination
router.get('/', async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '10', 10);
  const skip = (page - 1) * limit;
  const { category, rating } = req.query;

  const filter = { status: 'Approved' };
  if (category) filter.category = category;
  if (rating) filter.rating = parseInt(rating, 10);

  const [items, total] = await Promise.all([
    Review.find(filter)
      .populate('author', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Review.countDocuments(filter),
  ]);

  res.json({
    data: items,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

// GET /api/v1/reviews/admin - admin: list all reviews (any status)
router.get('/admin', protect, admin, async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '10', 10);
  const skip = (page - 1) * limit;
  const { status } = req.query;

  const filter = {};
  if (status) filter.status = status;

  const [items, total] = await Promise.all([
    Review.find(filter)
      .populate('author', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Review.countDocuments(filter),
  ]);

  res.json({
    data: items,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

// GET /api/v1/reviews/my - user's own reviews
router.get('/my', protect, async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '10', 10);
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Review.find({ author: req.user._id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Review.countDocuments({ author: req.user._id }),
  ]);

  res.json({
    data: items,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

// POST /api/v1/reviews - create review (protected)
router.post(
  '/',
  protect,
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('content').notEmpty().withMessage('Content is required'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { title, content, rating, category } = req.body;

    const review = new Review({
      title,
      content,
      rating,
      category,
      author: req.user._id,
    });

    await review.save();
    const populated = await Review.findById(review._id).populate('author', 'name');
    res.status(201).json(populated);
  }
);

// PUT /api/v1/reviews/:id - update review (user can update own, admin can update any)
router.put('/:id', protect, async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) return res.status(404).json({ message: 'Review not found' });

  // Check if user owns the review or is admin
  if (review.author.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
    return res.status(403).json({ message: 'Not authorized to update this review' });
  }

  const update = { ...req.body };
  // Only admin can change status
  if (req.user.role !== 'Admin') {
    delete update.status;
  }

  const updated = await Review.findByIdAndUpdate(req.params.id, update, {
    new: true,
    runValidators: true,
  }).populate('author', 'name');

  res.json(updated);
});

// DELETE /api/v1/reviews/:id - delete review (user can delete own, admin can delete any)
router.delete('/:id', protect, async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) return res.status(404).json({ message: 'Review not found' });

  // Check if user owns the review or is admin
  if (review.author.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
    return res.status(403).json({ message: 'Not authorized to delete this review' });
  }

  await Review.findByIdAndDelete(req.params.id);
  res.json({ message: 'Review deleted' });
});

// PUT /api/v1/reviews/:id/approve - admin approve review
router.put('/:id/approve', protect, admin, async (req, res) => {
  const updated = await Review.findByIdAndUpdate(
    req.params.id,
    { status: 'Approved' },
    { new: true }
  ).populate('author', 'name');
  
  if (!updated) return res.status(404).json({ message: 'Review not found' });
  res.json(updated);
});

// PUT /api/v1/reviews/:id/reject - admin reject review
router.put('/:id/reject', protect, admin, async (req, res) => {
  const updated = await Review.findByIdAndUpdate(
    req.params.id,
    { status: 'Rejected' },
    { new: true }
  ).populate('author', 'name');
  
  if (!updated) return res.status(404).json({ message: 'Review not found' });
  res.json(updated);
});

module.exports = router;

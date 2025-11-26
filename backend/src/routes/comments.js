const express = require('express');
const { body, validationResult } = require('express-validator');
const Comment = require('../models/Comment');
const BlogPost = require('../models/BlogPost');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

// GET /api/v1/comments/admin - list comments for moderation (admin)
router.get('/admin', protect, admin, async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '20', 10);
  const skip = (page - 1) * limit;
  const { status } = req.query; // 'pending' | 'approved' optional

  const filter = {};
  if (status === 'pending') filter.isApproved = false;
  if (status === 'approved') filter.isApproved = true;

  const [items, total] = await Promise.all([
    Comment.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Comment.countDocuments(filter),
  ]);

  res.json({ data: items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
});

// POST /api/v1/comments/:postId - public create comment (pending approval)
router.post(
  '/:postId',
  [
    body('authorName').notEmpty().withMessage('Name is required'),
    body('content').notEmpty().withMessage('Content is required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { postId } = req.params;
    const post = await BlogPost.findById(postId);
    if (!post || post.status !== 'Published') return res.status(404).json({ message: 'Post not found' });

    const comment = await Comment.create({
      postId,
      authorName: req.body.authorName,
      authorEmail: req.body.authorEmail,
      content: req.body.content,
    });
    res.status(201).json(comment);
  }
);

// GET /api/v1/comments/:postId - public approved comments for a post
router.get('/:postId', async (req, res) => {
  const comments = await Comment.find({ postId: req.params.postId, isApproved: true }).sort({ createdAt: -1 });
  res.json(comments);
});

// PUT /api/v1/comments/:commentId/approve - admin approve
router.put('/:commentId/approve', protect, admin, async (req, res) => {
  const updated = await Comment.findByIdAndUpdate(
    req.params.commentId,
    { isApproved: true },
    { new: true }
  );
  if (!updated) return res.status(404).json({ message: 'Comment not found' });
  res.json(updated);
});

// DELETE /api/v1/comments/:commentId - admin delete
router.delete('/:commentId', protect, admin, async (req, res) => {
  const deleted = await Comment.findByIdAndDelete(req.params.commentId);
  if (!deleted) return res.status(404).json({ message: 'Comment not found' });
  res.json({ message: 'Comment deleted' });
});

module.exports = router;

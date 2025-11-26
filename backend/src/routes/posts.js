const express = require('express');
const { body, validationResult } = require('express-validator');
const slugify = require('slugify');
const sanitizeHtml = require('sanitize-html');
const BlogPost = require('../models/BlogPost');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

// GET /api/v1/posts - public published posts with pagination and optional filters
router.get('/', async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '10', 10);
  const skip = (page - 1) * limit;
  const { category, tag, search } = req.query;

  const filter = { status: 'Published' };
  if (category) filter.category = category;
  if (tag) filter.tags = { $in: [tag] };
  if (search) filter.title = { $regex: search, $options: 'i' };

  const [items, total] = await Promise.all([
    BlogPost.find(filter)
      .populate('author', 'name email')
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    BlogPost.countDocuments(filter),
  ]);

  res.json({
    data: items,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

// GET /api/v1/posts/admin - admin: list all posts (any status)
router.get('/admin', protect, admin, async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '10', 10);
  const skip = (page - 1) * limit;
  const { status } = req.query; // optional status filter

  const filter = {};
  if (status) filter.status = status;

  const [items, total] = await Promise.all([
    BlogPost.find(filter)
      .populate('author', 'name email')
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    BlogPost.countDocuments(filter),
  ]);

  res.json({
    data: items,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});

// GET /api/v1/posts/:slug - public single published post by slug
router.get('/:slug', async (req, res) => {
  const post = await BlogPost.findOne({ slug: req.params.slug, status: 'Published' })
    .populate('author', 'name email')
    .populate('category', 'name slug');
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json(post);
});

// POST /api/v1/posts - protected create
router.post(
  '/',
  protect,
  admin,
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('content').notEmpty().withMessage('Content is required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { title, content, featuredImage, category, tags, status, isFeatured } = req.body;

    // Sanitize HTML content
    const sanitizedContent = sanitizeHtml(content, {
      allowedTags: ['p', 'br', 'strong', 'em', 'u', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'a', 'img', 'blockquote'],
      allowedAttributes: {
        'a': ['href', 'target'],
        'img': ['src', 'alt', 'width', 'height']
      }
    });

    const post = new BlogPost({
      title,
      content: sanitizedContent,
      featuredImage,
      author: req.user._id,
      category,
      tags,
      status: status || 'Draft',
      isFeatured: !!isFeatured,
    });
    await post.save();
    const populated = await BlogPost.findById(post._id)
      .populate('author', 'name email')
      .populate('category', 'name slug');
    res.status(201).json(populated);
  }
);

// PUT /api/v1/posts/:id - protected update
router.put(
  '/:id',
  protect,
  admin,
  async (req, res) => {
    const update = { ...req.body };
    if (update.title && !update.slug) {
      update.slug = slugify(update.title, { lower: true, strict: true });
    }
    
    // Sanitize HTML content if being updated
    if (update.content) {
      update.content = sanitizeHtml(update.content, {
        allowedTags: ['p', 'br', 'strong', 'em', 'u', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'a', 'img', 'blockquote'],
        allowedAttributes: {
          'a': ['href', 'target'],
          'img': ['src', 'alt', 'width', 'height']
        }
      });
    }

    const post = await BlogPost.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    })
      .populate('author', 'name email')
      .populate('category', 'name slug');

    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  }
);

// DELETE /api/v1/posts/:id - protected delete
router.delete('/:id', protect, admin, async (req, res) => {
  const post = await BlogPost.findByIdAndDelete(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json({ message: 'Post deleted' });
});

module.exports = router;

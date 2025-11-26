const express = require('express');
const BlogPost = require('../models/BlogPost');
const Video = require('../models/Video');

const router = express.Router();

// GET /api/v1/search?q=term
router.get('/', async (req, res) => {
  const q = (req.query.q || '').toString().trim();
  if (!q) return res.json({ posts: [], videos: [] });

  const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');

  const [posts, videos] = await Promise.all([
    BlogPost.find({ status: 'Published', title: regex })
      .select('title slug featuredImage createdAt isFeatured')
      .sort({ createdAt: -1 })
      .limit(10),
    Video.find({ title: regex })
      .select('videoId title thumbnailUrl publishedAt isFeatured')
      .sort({ publishedAt: -1 })
      .limit(10),
  ]);

  res.json({ posts, videos });
});

module.exports = router;

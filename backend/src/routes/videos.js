const express = require('express');
const Video = require('../models/Video');
const FeaturedVideo = require('../models/FeaturedVideo');
const { protect, admin } = require('../middleware/auth');
const { syncLatestVideos } = require('../services/youtubeService');

const router = express.Router();

// GET /api/v1/videos - list all videos, paginated, newest first
router.get('/', async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '12', 10);
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Video.find({}).sort({ publishedAt: -1 }).skip(skip).limit(limit),
    Video.countDocuments({}),
  ]);

  res.json({ data: items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
});

// FEATURED VIDEOS (ADMIN)
// GET /api/v1/videos/featured (admin list all)
router.get('/featured', protect, admin, async (req, res) => {
  const items = await FeaturedVideo.find({}).sort({ slot: 1 });
  res.json(items);
});

// GET /api/v1/videos/featured/public (public: active up to 4)
router.get('/featured/public', async (req, res) => {
  const items = await FeaturedVideo.find({ isActive: true }).sort({ slot: 1 }).limit(4);
  res.json(items);
});

// POST /api/v1/videos/featured (admin create or upsert by slot)
router.post('/featured', protect, admin, async (req, res) => {
  const { videoId, title, description, slot } = req.body;
  if (!videoId || !title || !slot) return res.status(400).json({ message: 'videoId, title and slot are required' });
  if (slot < 1 || slot > 4) return res.status(400).json({ message: 'slot must be between 1 and 4' });

  const existing = await FeaturedVideo.findOne({ slot });
  let doc;
  if (existing) {
    existing.videoId = videoId;
    existing.title = title;
    existing.description = description;
    existing.isActive = true;
    doc = await existing.save();
  } else {
    doc = await FeaturedVideo.create({ videoId, title, description, slot, isActive: true });
  }
  res.status(201).json(doc);
});

// PUT /api/v1/videos/featured/:id (admin update)
router.put('/featured/:id', protect, admin, async (req, res) => {
  const { videoId, title, description, slot, isActive } = req.body;
  const update = {};
  if (videoId !== undefined) update.videoId = videoId;
  if (title !== undefined) update.title = title;
  if (description !== undefined) update.description = description;
  if (isActive !== undefined) update.isActive = isActive;
  if (slot !== undefined) {
    if (slot < 1 || slot > 4) return res.status(400).json({ message: 'slot must be between 1 and 4' });
    const conflict = await FeaturedVideo.findOne({ slot, _id: { $ne: req.params.id } });
    if (conflict) return res.status(400).json({ message: 'Slot already used by another video' });
    update.slot = slot;
  }
  const doc = await FeaturedVideo.findByIdAndUpdate(req.params.id, update, { new: true });
  if (!doc) return res.status(404).json({ message: 'Featured video not found' });
  res.json(doc);
});

// DELETE /api/v1/videos/featured/:id (admin delete)
router.delete('/featured/:id', protect, admin, async (req, res) => {
  const doc = await FeaturedVideo.findByIdAndDelete(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Featured video not found' });
  res.json({ message: 'Deleted' });
});

// GET /api/v1/videos/:videoId - single video by YouTube videoId
router.get('/:videoId', async (req, res) => {
  const v = await Video.findOne({ videoId: req.params.videoId });
  if (!v) return res.status(404).json({ message: 'Video not found' });
  res.json(v);
});

// POST /api/v1/videos/sync - manual sync (protected admin)
router.post('/sync', protect, admin, async (req, res) => {
  try {
    const result = await syncLatestVideos();
    res.json({ message: 'Sync completed', ...result });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Sync failed' });
  }
});

module.exports = router;

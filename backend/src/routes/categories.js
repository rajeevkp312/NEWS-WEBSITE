const express = require('express');
const { body, validationResult } = require('express-validator');
const slugify = require('slugify');
const Category = require('../models/Category');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

// GET /api/v1/categories - list all categories
router.get('/', async (req, res) => {
  const list = await Category.find({}).sort({ name: 1 });
  res.json(list);
});

// POST /api/v1/categories - create category (admin)
router.post(
  '/',
  protect,
  admin,
  [body('name').notEmpty().withMessage('Name is required')],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name } = req.body;
    const slug = slugify(name, { lower: true, strict: true });
    try {
      const cat = await Category.create({ name, slug });
      res.status(201).json(cat);
    } catch (err) {
      if (err.code === 11000) {
        return res.status(409).json({ message: 'Category already exists' });
      }
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

module.exports = router;

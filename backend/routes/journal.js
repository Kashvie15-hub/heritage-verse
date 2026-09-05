const express = require('express');
const User = require('../models/User');
const requireAuth = require('../middleware/auth');

const router = express.Router();
const CATEGORIES = ['favorites', 'plans', 'visited'];

router.use(requireAuth);

// GET /api/journal  -> the logged-in user's saved lists
router.get('/', async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({
    favorites: user.favorites,
    plans: user.plans,
    visited: user.visited,
  });
});

// POST /api/journal/add  { category, name }
router.post('/add', async (req, res) => {
  const { category, name } = req.body;
  if (!CATEGORIES.includes(category) || !name) {
    return res.status(400).json({ message: 'Invalid category or name' });
  }

  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: 'User not found' });

  if (!user[category].includes(name)) {
    user[category].push(name);
    await user.save();
  }

  res.json({ [category]: user[category] });
});

// POST /api/journal/remove  { category, name }
router.post('/remove', async (req, res) => {
  const { category, name } = req.body;
  if (!CATEGORIES.includes(category) || !name) {
    return res.status(400).json({ message: 'Invalid category or name' });
  }

  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: 'User not found' });

  user[category] = user[category].filter((item) => item !== name);
  await user.save();

  res.json({ [category]: user[category] });
});

module.exports = router;

const router = require('express').Router();
const Song = require('../models/Song');

router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.language) filter.language = req.query.language;
    if (req.query.category) filter.category = req.query.category;
    if (req.query.q) filter.$or = [
      { title: { $regex: req.query.q, $options: 'i' } },
      { artist: { $regex: req.query.q, $options: 'i' } }
    ];
    const songs = await Song.find(filter).sort({ createdAt: -1 }).limit(100);
    res.json({ songs });
  } catch (error) { next(error); }
});

router.post('/', async (req, res, next) => {
  try {
    const { title, audioUrl, license } = req.body;
    if (!title || !audioUrl || !license?.type || !license?.redistributionAllowed) {
      return res.status(400).json({ message: 'Title, audio URL and verified redistribution permission are required.' });
    }
    const song = await Song.create(req.body);
    res.status(201).json({ song });
  } catch (error) { next(error); }
});

module.exports = router;
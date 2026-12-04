const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  artist: { type: String, default: 'Unknown artist' },
  language: { type: String, default: 'Hindi' },
  category: { type: String, default: 'Uncategorized' },
  mood: { type: String, default: 'Any mood' },
  coverUrl: String,
  audioUrl: { type: String, required: true },
  license: {
    type: { type: String, required: true },
    creator: String,
    sourceUrl: String,
    attribution: String,
    commercialUse: { type: Boolean, default: false },
    redistributionAllowed: { type: Boolean, default: false }
  }
}, { timestamps: true });

module.exports = mongoose.model('Song', songSchema);
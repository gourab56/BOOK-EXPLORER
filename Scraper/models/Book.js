const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  inStock: { type: Boolean, index: true },
  rating: { type: Number, index: true },
  detailUrl: { type: String, required: true, unique: true, index: true },
  thumbnailUrl: { type: String },
  scrapedAt: { type: Date }
}, { timestamps: true });

BookSchema.index({ title: 'text' });

module.exports = mongoose.model('Book', BookSchema);

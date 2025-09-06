import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  rating: { type: Number, default: 0 },
  inStock: { type: Boolean, default: true },
  thumbnailUrl: String,
  detailUrl: String,
  scrapedAt: { type: Date, default: Date.now },
});

export default mongoose.model("Book", bookSchema);

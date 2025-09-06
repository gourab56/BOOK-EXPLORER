import mongoose from "mongoose";
import Book from "../models/Book.js";


export async function listBooks(req, res, next) {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));
    const skip = (page - 1) * limit;

    const { title, rating, minPrice, maxPrice, inStock, sortBy } = req.query;

    const filters = {};

    if (title) {
      filters.title = { $regex: title, $options: "i" };
    }

    if (rating !== undefined) {
      const r = Number(rating);
      if (!Number.isNaN(r)) filters.rating = r;
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      filters.price = {};
      if (!Number.isNaN(Number(minPrice))) filters.price.$gte = Number(minPrice);
      if (!Number.isNaN(Number(maxPrice))) filters.price.$lte = Number(maxPrice);
      if (Object.keys(filters.price).length === 0) delete filters.price;
    }

    if (inStock !== undefined) {
      if (inStock === "true") filters.inStock = true;
      if (inStock === "false") filters.inStock = false;
    }

    const total = await Book.countDocuments(filters);

    let query = Book.find(filters).skip(skip).limit(limit);

    if (sortBy) {
      const sortFields = {};
      sortBy
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((p) => {
          if (p.startsWith("-")) sortFields[p.substring(1)] = -1;
          else sortFields[p] = 1;
        });
      query = query.sort(sortFields);
    } else {
      query = query.sort({ scrapedAt: -1 });
    }

    const data = await query.exec();

    res.json({
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    next(err);
  }
}


export async function getBookById(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid book id" });
    }

    const book = await Book.findById(id).exec();
    if (!book) return res.status(404).json({ error: "Book not found" });

    res.json({ data: book });
  } catch (err) {
    next(err);
  }
}

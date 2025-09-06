import { useEffect, useState } from "react";
import { fetchBooks } from "./api";
import BookCard from "./components/BookCard";
import BookModal from "./components/BookModal";

export default function App() {
  const [books, setBooks] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(12);

  // search + filters
  const [search, setSearch] = useState("");
  const [rating, setRating] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [inStock, setInStock] = useState("");

  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);

  // fetch books whenever filters or page changes
  useEffect(() => {
    setLoading(true);
    fetchBooks({
      page,
      limit,
      title: search.trim() !== "" ? search.trim() : undefined,
      rating: rating || undefined,
      minPrice: minPrice || undefined,
      maxPrice: maxPrice || undefined,
      inStock: inStock || undefined,
    })
      .then((res) => {
        if (Array.isArray(res)) {
          setBooks(res);
          setTotal(res.length);
        } else {
          setBooks(res.data || []);
          setTotal(res.meta?.total || 0);
        }
      })
      .finally(() => setLoading(false));
  }, [page, search, rating, minPrice, maxPrice, inStock, limit]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 text-gray-800">
      {/* SaaS Header */}
  
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent tracking-tight">
            📚 Book Explorer
          </h1>
          <input
            type="text"
            placeholder="🔍 Search books..."
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            className="w-72 px-4 py-2 rounded-full border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />
        </div>
      </header>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-6 mt-6">
        <div className="flex flex-wrap justify-center gap-4 bg-white/70 backdrop-blur-lg p-5 rounded-2xl shadow-lg">
          {/* Rating Filter */}
          <select
            value={rating}
            onChange={(e) => {
              setPage(1);
              setRating(e.target.value);
            }}
            className="px-4 py-2 rounded-full border shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          >
            <option value="">All Ratings</option>
            <option value="5">⭐⭐⭐⭐⭐ (5)</option>
            <option value="4">⭐⭐⭐⭐ (4+)</option>
            <option value="3">⭐⭐⭐ (3+)</option>
            <option value="2">⭐⭐ (2+)</option>
            <option value="1">⭐ (1+)</option>
          </select>

          {/* Price Range */}
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => {
                setPage(1);
                setMinPrice(e.target.value);
              }}
              className="w-24 px-3 py-2 rounded-full border shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <span className="text-gray-500">-</span>
            <input
              type="number"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => {
                setPage(1);
                setMaxPrice(e.target.value);
              }}
              className="w-24 px-3 py-2 rounded-full border shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* In Stock Filter */}
          <select
            value={inStock}
            onChange={(e) => {
              setPage(1);
              setInStock(e.target.value);
            }}
            className="px-4 py-2 rounded-full border shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          >
            <option value="">All Stock</option>
            <option value="true">In Stock </option>
            <option value="false">Out of Stock </option>
          </select>
        </div>
      </div>

      {/* Book Grid / Loading / No Data */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="h-48 bg-gray-200 animate-pulse rounded-2xl"
              />
            ))}
          </div>
        ) : books.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6">
            {books.map((book) => (
              <BookCard
                key={book._id}
                book={book}
                onClick={setSelectedBook}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-10 text-lg">
            No books found
          </p>
        )}

        {/* Pagination */}
        {/* Pagination */}
{total > limit && (
  <div className="flex flex-col items-center mt-10 gap-3">
    {/* Page info */}
    <p className="text-gray-600 text-sm">
      Page <span className="font-semibold">{page}</span> of <span className="font-semibold">{Math.ceil(total / limit)}</span>
    </p>

    {/* Buttons */}
    <div className="flex gap-2 flex-wrap">
      {/* Prev button */}
      <button
        onClick={() => setPage(Math.max(1, page - 1))}
        disabled={page === 1}
        className="px-3 py-1 rounded-full font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
      >
        Prev
      </button>

      {/* Page numbers (show max 5 pages around current) */}
      {Array.from({ length: Math.min(5, Math.ceil(total / limit)) }, (_, i) => {
        let pageNum;
        const totalPages = Math.ceil(total / limit);
        if (totalPages <= 5) {
          pageNum = i + 1;
        } else {
          if (page <= 3) pageNum = i + 1;
          else if (page >= totalPages - 2) pageNum = totalPages - 4 + i;
          else pageNum = page - 2 + i;
        }

        const isActive = page === pageNum;
        return (
          <button
            key={pageNum}
            onClick={() => setPage(pageNum)}
            className={`
              px-4 py-2 rounded-full font-medium transition
              ${isActive
                ? "bg-gradient-to-r from-indigo-600 to-blue-500 text-white shadow-lg"
                : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 hover:scale-105"
              }
              focus:outline-none focus:ring-2 focus:ring-blue-400
            `}
          >
            {pageNum}
          </button>
        );
      })}

      {/* Next button */}
      <button
        onClick={() => setPage(Math.min(Math.ceil(total / limit), page + 1))}
        disabled={page === Math.ceil(total / limit)}
        className="px-3 py-1 rounded-full font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
      >
        Next
      </button>
    </div>
  </div>
)}

      </div>

      {/* Book Modal */}
      {selectedBook && (
        <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </div>
  );
}

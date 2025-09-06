export default function BookCard({ book, onClick }) {
  return (
    <div
      onClick={() => onClick(book)}
      className="group bg-white/90 backdrop-blur-sm shadow-sm rounded-2xl overflow-hidden cursor-pointer 
                 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-gray-100"
    >
      {/* Thumbnail */}
      <div className="relative w-full h-56 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <img
          src={book.thumbnailUrl}
          alt={book.title}
          className="max-h-48 object-contain transition-transform duration-300 group-hover:scale-110"
        />
        {/* Quick View Badge */}
        <span className="absolute bottom-2 right-2 bg-blue-600 text-white text-xs px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition">
          View
        </span>
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        {/* Title */}
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-blue-700 transition">
          {book.title}
        </h3>

        {/* Price & Stock */}
        <div className="flex items-center justify-between">
          <p className="text-lg font-bold text-blue-600">₹{book.price}</p>
          <span
            className={`text-xs font-medium px-2 py-1 rounded-full ${
              book.inStock
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-600"
            }`}
          >
            {book.inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 text-yellow-500 text-sm">
          {"⭐".repeat(Math.round(book.rating))}
          <span className="text-gray-500 text-xs ml-1">
            ({book.rating.toFixed(1)})
          </span>
        </div>
      </div>
    </div>
  );
}

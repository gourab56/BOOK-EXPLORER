export default function BookModal({ book, onClose }) {
  if (!book) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      {/* Modal Box */}
      <div className="relative bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl w-full max-w-lg p-6 overflow-hidden animate-scaleIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-red-500 text-xl transition"
        >
          ✖
        </button>

        {/* Thumbnail */}
        <div className="relative w-full h-64 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center overflow-hidden">
          <img
            src={book.thumbnailUrl}
            alt={book.title}
            className="max-h-60 object-contain transition-transform duration-500 hover:scale-110"
          />
        </div>

        {/* Content */}
        <div className="mt-6 space-y-3">
          <h2 className="text-2xl font-bold text-gray-800 tracking-wide">
            {book.title}
          </h2>

          <p className="text-2xl font-extrabold text-blue-600">
            ₹{book.price}
          </p>

          <p
            className={`font-medium text-sm px-3 py-1 w-fit rounded-full ${
              book.inStock
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-600"
            }`}
          >
            {book.inStock ? "✅ In Stock" : "❌ Out of Stock"}
          </p>

          <div className="flex items-center gap-1 text-yellow-500 text-lg">
            {"⭐".repeat(Math.round(book.rating))}
            <span className="text-gray-500 text-sm ml-1">
              ({book.rating.toFixed(1)})
            </span>
          </div>

          {/* CTA */}
          <a
            href={book.detailUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-4 px-5 py-2 bg-blue-600 text-white font-medium rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg transition"
          >
            View Detail Page
          </a>
        </div>
      </div>

      {/* Animations with Tailwind */}
      <style jsx>{`
        .animate-scaleIn {
          animation: scaleIn 0.25s ease-out forwards;
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.85);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}

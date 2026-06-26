import { Link } from "react-router-dom";

function WishlistItem({ item, onRemove }) {
  const { id, product } = item;

  return (
    <div className="group border border-gray-100 rounded-xl overflow-hidden hover:border-gray-200 transition">

      {/* Image */}
      <div className="relative bg-gray-50 aspect-square flex items-center justify-center text-gray-300">
        {product?.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-5xl">🛍️</span>
        )}

        {/* Remove button */}
        <button
          onClick={() => onRemove(id)}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-200 transition"
          aria-label="Remove from wishlist"
        >
          ✕
        </button>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
          {product?.category?.name ?? "—"}
        </p>
        <p className="text-sm font-medium text-gray-900 mb-3 leading-snug">
          {product?.name}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-base font-medium">${product?.price}</span>
          <Link
            to={`/products/${product?.slug}`}
            className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition"
          >
            View →
          </Link>
        </div>
      </div>

    </div>
  );
}

export default WishlistItem;
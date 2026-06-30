import { Link } from "react-router-dom";

function WishlistItem({ item, onRemove }) {
  const { id, product } = item;

  return (
    <div className="group bg-white border border-gray-100 rounded-xl overflow-hidden hover:border-gray-200 transition-colors duration-150">

      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        {product?.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
        )}

        {/* Remove — visible on hover */}
        <button
          onClick={() => onRemove(id)}
          aria-label="Remove from wishlist"
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 opacity-0 group-hover:opacity-100 hover:bg-red-50 hover:border-red-200 hover:text-red-500 transition-all duration-150"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">
          {product?.category?.name ?? "—"}
        </p>
        <p className="text-sm font-medium text-gray-900 mb-3 truncate">
          {product?.name}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-900">${product?.price}</span>
          <Link
            to={`/products/${product?.slug}`}
            className="flex items-center gap-1 text-xs text-gray-500 border border-gray-200 rounded-lg px-2.5 py-1 hover:bg-gray-50 hover:border-gray-300 transition-colors"
          >
            View
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default WishlistItem;
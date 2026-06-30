import { Link } from "react-router-dom";

function WishlistEmpty() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-14 h-14 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center mb-5">
        <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </div>
      <h2 className="text-base font-medium text-gray-800 mb-2">Nothing saved yet</h2>
      <p className="text-sm text-gray-400 mb-6 leading-relaxed">
        Items you heart will appear here.<br />Start exploring to find something you love.
      </p>
      <Link
        to="/products"
        className="px-5 py-2 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-gray-700 transition-colors"
      >
        Browse products
      </Link>
    </div>
  );
}

export default WishlistEmpty;
import { Link } from "react-router-dom";

function WishlistEmpty() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-2xl mb-4">
        🤍
      </div>
      <h2 className="text-lg font-medium text-gray-800 mb-1">Your wishlist is empty</h2>
      <p className="text-sm text-gray-400 mb-6">Save items you love and come back to them anytime.</p>
      <Link
        to="/shop"
        className="px-5 py-2 rounded-lg bg-slate-900 text-white text-sm hover:bg-slate-700 transition"
      >
        Browse products
      </Link>
    </div>
  );
}

export default WishlistEmpty;
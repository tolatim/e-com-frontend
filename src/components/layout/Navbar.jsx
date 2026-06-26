import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { FaUser } from "react-icons/fa";

function Navbar() {
  const {cart} = useCart();  
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-slate-800"
          >
            ShopEase
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className="text-slate-600 hover:text-black transition"
            >
              Home
            </Link>

            <Link
              to="/shop"
              className="text-slate-600 hover:text-black transition"
            >
              Shop
            </Link>

            <Link
              to="/wishlist"
              className="text-slate-600 hover:text-black transition"
            >
              Wishlist
            </Link>

            <Link
                to="/about"
                className="text-slate-600 hover:text-black transition"
            >About</Link>
            <Link
              to="/contact"
              className="text-slate-600 hover:text-black transition"
            >
              Contact
            </Link>
          </div>

          {/* Search + Cart */}
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search..."
              className="hidden md:block border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <Link
              to="/cart"
              className="relative"
            >
              🛒
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cart?.data?.length ?? 0}
              </span>
            </Link>

            <Link
              to="/login"
            >
              <FaUser />
            </Link>
            <Link
              to="/login"
              className="bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../../context/CartContext";
import { useWishlistContext } from "../../context/WishlistContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isInWishlist, getWishlistId, add, remove } = useWishlistContext();
  const [added, setAdded] = useState(false);
  const inList = isInWishlist(product.id);

  const handleAddToCart = async () => {
    await addToCart(product.id);
    toast.success("Added to cart 🛒");
  };

  return (

    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="bg-white rounded-xl border border-gray-100 overflow-hidden group"
    >

      {/* Image */}
      <Link to={`/products/${product.slug}`}>
        <div className="relative h-52 bg-gray-50 overflow-hidden">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute top-2.5 left-2.5 bg-indigo-600 text-white text-[10px] font-medium tracking-widest uppercase px-2 py-1 rounded-full">
            New
          </span>
          <button
            onClick={(e) => {
              e.preventDefault();

              if (inList) {
                remove(getWishlistId(product.id));
                toast.info("Removed from Wishlist");
              } else {
                add(product.id);
                toast.success("Added to Wishlist");
              }
            }}
            className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full border flex items-center justify-center transition-all
              ${inList
                ? "bg-red-50 border-red-200 text-red-500"
                : "bg-white/80 border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-400"
              }`}
          >
            {inList ? "♥" : "♡"}
          </button>
        </div>
      </Link>

      {/* Body */}
      <div className="p-4">
        <Link to={`/products/${product.slug}`}>
          <p className="font-medium text-gray-900 truncate hover:text-indigo-600 transition-colors">
            {product.name}
          </p>
        </Link>
        <p className="text-xs text-gray-400 mt-0.5 truncate">{product.description}</p>

        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-semibold text-gray-900">${product.price}</span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${product.stock > 0
            ? "bg-green-50 text-green-600"
            : "bg-red-50 text-red-500"
            }`}>
            {product.stock > 0 ? `${product.stock} left` : "Sold out"}
          </span>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className={`mt-3 w-full py-2 rounded-lg text-sm font-medium transition-all
            ${added
              ? "bg-green-500 text-white"
              : product.stock === 0
                ? "bg-gray-100 text-gray-400 cursor-default"
                : "bg-gray-900 text-white hover:bg-gray-700"
            }`}
        >
          {added ? "Added ✓" : product.stock === 0 ? "Out of stock" : "Add to cart"}
        </button>

      </div>
    </motion.div>
  );
}

export default ProductCard;
import { useCart } from "../../context/CartContext";
import { motion } from "framer-motion";
import WishlistButton from "../wishlist/WishlistButton";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg"
    >
      {/* Image + wishlist button */}
      <div className="relative">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-48 object-cover"
        />

        {/* Wishlist button */}
        <div className="absolute top-2 right-2">
          <WishlistButton productId={product.id} />
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-slate-500 mt-2">{product.description}</p>

        <div className="flex items-center justify-between mt-4">
          <span className="font-bold text-xl">${product.price}</span>

          <button
            onClick={() => addToCart(product.id)}
            className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default ProductCard;
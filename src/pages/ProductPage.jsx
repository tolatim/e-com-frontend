import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import useProduct from "../hooks/useProduct";
import { useCart } from "../context/CartContext";
import { useWishlistContext } from "../context/WishlistContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProductPage() {
    const { slug } = useParams();
    const { product, loading, error } = useProduct(slug);
    const { addToCart } = useCart();
    const { isInWishlist, getWishlistId, add, remove } = useWishlistContext();
    const [added, setAdded] = useState(false);

    const handleAddToCart = async () => {
        await addToCart(product.id);
        toast.success("Added to cart 🛒");
    };

    if (loading) return (
        <div className="max-w-5xl mx-auto px-4 py-12 animate-pulse">
            <div className="flex flex-col md:flex-row gap-10">
                <div className="w-full md:w-1/2 aspect-square bg-gray-100 rounded-2xl" />
                <div className="flex-1 space-y-4 pt-4">
                    <div className="h-4 bg-gray-100 rounded w-24" />
                    <div className="h-8 bg-gray-100 rounded w-3/4" />
                    <div className="h-4 bg-gray-100 rounded w-full" />
                    <div className="h-4 bg-gray-100 rounded w-2/3" />
                    <div className="h-10 bg-gray-100 rounded w-1/3 mt-6" />
                </div>
            </div>
        </div>
    );

    if (error || !product) return (
        <div className="max-w-5xl mx-auto px-4 py-20 text-center">
            <p className="text-gray-400 mb-4">Product not found.</p>
            <Link to="/" className="text-sm text-indigo-600 hover:underline">
                ← Back to shop
            </Link>
        </div>
    );

    const inList = isInWishlist(product.id);

    return (
        <div className="max-w-5xl mx-auto px-4 py-12">

            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-gray-400 mb-8">
                <Link to="/" className="hover:text-gray-600 transition">Home</Link>
                <span>/</span>
                <Link to="/products" className="hover:text-gray-600 transition">Products</Link>
                <span>/</span>
                <span className="text-gray-600">{product.name}</span>
            </nav>

            <div className="flex flex-col md:flex-row gap-10">

                {/* Image */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className="w-full md:w-1/2"
                >
                    <div className="relative aspect-square bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
                        <img
                            src={product.image_url}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                        {product.stock === 0 && (
                            <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                                <span className="text-sm font-medium text-gray-500 border border-gray-300 rounded-full px-4 py-1.5">
                                    Out of stock
                                </span>
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Info */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex-1 flex flex-col"
                >
                    {/* Category */}
                    <Link
                        to={`/categories/${product.category?.slug}`}
                        className="text-xs text-indigo-600 uppercase tracking-widest font-medium mb-3 hover:underline w-fit"
                    >
                        {product.category?.name}
                    </Link>

                    {/* Name */}
                    <h1 className="text-3xl font-semibold text-gray-900 mb-3 leading-tight">
                        {product.name}
                    </h1>

                    {/* Price */}
                    <p className="text-2xl font-bold text-gray-900 mb-4">
                        ${product.price}
                    </p>

                    {/* Stock */}
                    <p className={`text-sm mb-6 ${product.stock > 0 ? "text-green-600" : "text-red-500"}`}>
                        {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-gray-500 leading-relaxed mb-8">
                        {product.description}
                    </p>

                    {/* Actions */}
                    <div className="flex items-center gap-3 mt-auto">
                        <button
                            onClick={handleAddToCart}
                            disabled={product.stock === 0}
                            className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${added
                                    ? "bg-green-500 text-white"
                                    : product.stock === 0
                                        ? "bg-gray-100 text-gray-400 cursor-default"
                                        : "bg-gray-900 text-white hover:bg-gray-700"
                                }`}
                        >
                            {added ? "Added to cart ✓" : product.stock === 0 ? "Out of stock" : "Add to cart"}
                        </button>

                        <button
                            onClick={() => inList ? remove(getWishlistId(product.id)) : add(product.id)}
                            aria-label={inList ? "Remove from wishlist" : "Add to wishlist"}
                            className={`w-12 h-12 rounded-xl border flex items-center justify-center text-lg transition-all ${inList
                                    ? "bg-red-50 border-red-200 text-red-500"
                                    : "border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-400"
                                }`}
                        >
                            {inList ? "♥" : "♡"}
                        </button>
                    </div>

                    {/* Meta */}
                    <div className="mt-8 pt-6 border-t border-gray-100 space-y-2">
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                            <span className="font-medium text-gray-500">Category</span>
                            <span>·</span>
                            <span>{product.category?.name ?? "—"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                            <span className="font-medium text-gray-500">SKU</span>
                            <span>·</span>
                            <span>{product.slug}</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default ProductPage;
import { useCart } from "../../context/CartContext";
export default function NewArrivalCard({ product }) {
    const { addToCart } = useCart();
    return (
        <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
            {/* Badge */}
            <span className="absolute top-3 left-3 z-10 bg-indigo-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
                New
            </span>

            {/* Image */}
            <div className="overflow-hidden h-56 bg-gray-100">
                <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
            </div>

            {/* Info */}
            <div className="p-4">
                <h3 className="font-semibold text-gray-800 truncate">{product.name}</h3>
                <p className="text-sm text-gray-400 mt-0.5 truncate">{product.description}</p>

                <div className="flex items-center justify-between mt-3">
                    <span className="text-indigo-600 font-bold text-lg">${product.price}</span>
                    <span className="text-xs text-gray-400">
                        {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                    </span>
                </div>

                <button
                    disabled={product.stock === 0}
                    onClick={() => addToCart(product.id)}
                    className="mt-3 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 text-white text-sm font-medium py-2 rounded-xl transition-colors"
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
}
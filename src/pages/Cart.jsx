import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    getCart,
    updateCart,
    removeCart,
} from "../services/cart.service";

function Cart() {
    const [cart, setCart] = useState([]);
    const [meta, setMeta] = useState(null);
    const [removingId, setRemovingId] = useState(null);
    const [loadingId, setLoadingId] = useState(null);
    const navigate = useNavigate();

    const fetchCart = async () => {
        try {
            const res = await getCart();
            setCart(res.data.data);
            setMeta(res.data.meta);
        } catch (error) {
            setCart([]);
            setMeta([]);
        }


    };

    useEffect(() => {
        fetchCart();
    }, []);

    const increaseQty = async (item) => {
        setLoadingId(item.id);
        try {
            await updateCart(item.id, item.quantity + 1);
        } catch (err) {
            console.log('updateCart error:', err.response?.data); // 👈 shows exact Laravel message
        }
        await fetchCart();
        setLoadingId(null);
    };

    const decreaseQty = async (item) => {
        if (item.quantity <= 1) return;
        setLoadingId(item.id);
        await updateCart(item.id, item.quantity - 1);
        await fetchCart();
        setLoadingId(null);
    };

    const removeItem = async (id) => {
        setRemovingId(id);
        await removeCart(id);
        await fetchCart();
        setRemovingId(null);
    };

    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 px-4 py-10">
            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <p className="text-xs uppercase tracking-widest text-indigo-600 font-semibold mb-1">
                        Review your order
                    </p>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Your Cart
                        {itemCount > 0 && (
                            <span className="ml-3 text-sm font-normal bg-indigo-50 text-indigo-600 border border-indigo-200 px-2.5 py-0.5 rounded-full">
                                {itemCount} {itemCount === 1 ? "item" : "items"}
                            </span>
                        )}
                    </h1>
                </div>

                {cart.length === 0 ? (
                    /* Empty state */
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <div className="text-5xl mb-4">🛒</div>
                        <p className="text-gray-500 text-lg font-medium">Your cart is empty</p>
                        <p className="text-gray-400 text-sm mt-1">Add some items to get started</p>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-6">

                        {/* Cart Items */}
                        <div className="flex-1 space-y-3">
                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className={`group relative bg-white border border-gray-200 rounded-2xl p-5 flex items-center gap-5 transition-all duration-300 ${removingId === item.id ? "opacity-40 scale-95" : "opacity-100 scale-100"
                                        }`}
                                >
                                    {/* Product image placeholder */}
                                    {item.product.image_url ? (
                                        <img
                                            src={item.product.image_url}
                                            alt={item.product.name}
                                            className="w-16 h-16 rounded-xl object-cover bg-gray-100 flex-shrink-0"
                                        />
                                    ) : (
                                        <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0 text-2xl">
                                            📦
                                        </div>
                                    )}

                                    {/* Product info */}
                                    <div className="flex-1 min-w-0">
                                        <p className="font-semibold text-gray-900 truncate">{item.product.name}</p>
                                        {item.product.price && (
                                            <p className="text-sm text-gray-500 mt-0.5">
                                                ${Number(item.product.price).toFixed(2)} each
                                            </p>
                                        )}
                                    </div>

                                    {/* Quantity controls */}
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                        <button
                                            onClick={() => decreaseQty(item)}
                                            disabled={item.quantity <= 1 || loadingId === item.id}
                                            className="w-8 h-8 rounded-lg bg-gray-100 border border-gray-300 text-gray-600 hover:bg-gray-200 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center justify-center text-lg font-light"
                                        >
                                            −
                                        </button>

                                        <span className="w-8 text-center font-semibold text-gray-900 tabular-nums">
                                            {loadingId === item.id ? (
                                                <span className="inline-block w-3 h-3 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                                            ) : (
                                                item.quantity
                                            )}
                                        </span>

                                        <button
                                            onClick={() => increaseQty(item)}
                                            disabled={loadingId === item.id}
                                            className="w-8 h-8 rounded-lg bg-gray-100 border border-gray-300 text-gray-600 hover:bg-gray-200 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center justify-center text-lg font-light"
                                        >
                                            +
                                        </button>
                                    </div>

                                    {/* Line total */}
                                    {item.product.price && (
                                        <p className="w-20 text-right font-semibold text-gray-900 flex-shrink-0 tabular-nums">
                                            ${(Number(item.product.price) * item.quantity).toFixed(2)}
                                        </p>
                                    )}

                                    {/* Remove button */}
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        disabled={removingId === item.id}
                                        className="flex-shrink-0 w-8 h-8 rounded-lg text-gray-400 hover:text-rose-400 hover:bg-rose-400/10 transition-all disabled:opacity-30 flex items-center justify-center"
                                        title="Remove item"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                                        </svg>
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div className="lg:w-72 flex-shrink-0">
                            <div className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-6">
                                <h2 className="font-semibold text-gray-900 text-base mb-5">Order Summary</h2>

                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between text-gray-500">
                                        <span>Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</span>
                                        <span className="text-gray-900 font-medium">{meta?.subtotal ?? "—"}</span>
                                    </div>

                                    {meta?.shipping !== undefined && (
                                        <div className="flex justify-between text-gray-500">
                                            <span>Shipping</span>
                                            <span className="text-gray-900 font-medium">
                                                {meta.shipping === 0 ? (
                                                    <span className="text-emerald-600">Free</span>
                                                ) : meta.shipping}
                                            </span>
                                        </div>
                                    )}

                                    {meta?.tax !== undefined && (
                                        <div className="flex justify-between text-gray-500">
                                            <span>Tax</span>
                                            <span className="text-gray-900 font-medium">{meta.tax}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="border-t border-gray-200 mt-5 pt-5 flex justify-between items-baseline">
                                    <span className="font-semibold text-gray-900">Total</span>
                                    <span className="text-xl font-bold text-gray-900">
                                        {meta?.total ?? meta?.subtotal ?? "—"}
                                    </span>
                                </div>

                                <button onClick={() => navigate("/checkout")} className="mt-5 w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors">
                                    Proceed to Checkout
                                </button>

                                <button className="mt-2.5 w-full text-gray-400 hover:text-gray-600 text-sm py-2 transition-colors">
                                    Continue shopping
                                </button>
                            </div>
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
}

export default Cart;
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { getCart } from "../services/cart.service";

function Checkout() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [order, setOrder] = useState(null); // success state
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await getCart();
        const items = res.data.data;
        setCart(items);

        const sum = items.reduce(
          (acc, item) => acc + item.quantity * Number(item.product.price),
          0
        );
        setTotal(sum);
      } catch {
        setError("Failed to load your cart.");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  const placeOrder = async () => {
    setPlacing(true);
    setError(null);
    try {
      const res = await api.post("/checkout");
      setOrder(res.data.order);
    } catch (err) {
      setError(
        err.response?.data?.message ?? "Something went wrong. Please try again."
      );
    } finally {
      setPlacing(false);
    }
  };

  // ── Success state ──────────────────────────────────────────────
  if (order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white border border-gray-200 rounded-2xl p-10 max-w-md w-full text-center shadow-sm">
          {/* Checkmark */}
          <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-5">
            <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <p className="text-xs uppercase tracking-widest text-indigo-600 font-semibold mb-1">
            Order confirmed
          </p>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Thank you!
          </h1>
          <p className="text-gray-500 text-sm mb-6">
            Your order <span className="font-semibold text-gray-700">#{order.id}</span> has been placed and is now pending.
          </p>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-left mb-6 space-y-2 text-sm">
            <div className="flex justify-between text-gray-500">
              <span>Order ID</span>
              <span className="text-gray-900 font-medium">#{order.id}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Status</span>
              <span className="capitalize text-amber-600 font-medium">{order.status}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Total paid</span>
              <span className="text-gray-900 font-semibold">
                ${Number(order.total_price).toFixed(2)}
              </span>
            </div>
          </div>

          <button
            onClick={() => navigate("/")}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Continue shopping
          </button>
        </div>
      </div>
    );
  }

  // ── Loading ────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <span className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // ── Main checkout ──────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <p className="text-xs uppercase tracking-widest text-indigo-600 font-semibold mb-1">
            Almost there
          </p>
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
        </div>

        {/* Empty cart guard */}
        {cart.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center">
            <p className="text-gray-500">Your cart is empty.</p>
            <button
              onClick={() => navigate("/")}
              className="mt-4 text-indigo-600 hover:text-indigo-500 text-sm font-medium"
            >
              Go shopping →
            </button>
          </div>
        ) : (
          <>
            {/* Order items */}
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden mb-4">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-semibold text-gray-900 text-sm">
                  Order Summary ({cart.length} {cart.length === 1 ? "item" : "items"})
                </h2>
              </div>

              <ul className="divide-y divide-gray-100">
                {cart.map((item) => (
                  <li key={item.id} className="flex items-center gap-4 px-6 py-4">
                    {/* Image */}
                    {item.product.image_url ? (
                      <img
                        src={item.product.image_url}
                        alt={item.product.name}
                        className="w-12 h-12 rounded-xl object-cover bg-gray-100 flex-shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0 text-xl">
                        📦
                      </div>
                    )}

                    {/* Name + qty */}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate text-sm">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Qty {item.quantity} × ${Number(item.product.price).toFixed(2)}
                      </p>
                    </div>

                    {/* Line total */}
                    <p className="font-semibold text-gray-900 text-sm tabular-nums flex-shrink-0">
                      ${(item.quantity * Number(item.product.price)).toFixed(2)}
                    </p>
                  </li>
                ))}
              </ul>

              {/* Totals */}
              <div className="border-t border-gray-100 px-6 py-4 space-y-2 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span className="text-gray-900 font-medium">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Shipping</span>
                  <span className="text-emerald-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-gray-900 font-bold text-base pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-start gap-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl px-4 py-3 mb-4">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            )}

            {/* CTA */}
            <button
              onClick={placeOrder}
              disabled={placing}
              className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              {placing ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Placing order…
                </>
              ) : (
                <>
                  Place Order · ${total.toFixed(2)}
                </>
              )}
            </button>

            <button
              onClick={() => navigate("/cart")}
              className="mt-3 w-full text-gray-400 hover:text-gray-600 text-sm py-2 transition-colors"
            >
              ← Back to cart
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Checkout;
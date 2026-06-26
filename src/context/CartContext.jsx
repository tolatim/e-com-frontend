import { createContext, useContext, useEffect, useState } from "react";
import {
  getCart,
  addToCart as addCartApi,
  removeCart,
} from "../services/cart.service";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const isLoggedIn = () => !!localStorage.getItem("token");

  const fetchCart = async () => {
    if (!isLoggedIn()) {
      setCart([]);
      return;
    }
    try {
      const res = await getCart();
      // handle { data: [...] } or { data: { data: [...] } }
      const items = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.data)
        ? res.data.data
        : [];
      setCart(items);
    } catch {
      setCart([]);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const addToCart = async (productId) => {
    await addCartApi(productId, 1);
    await fetchCart();
  };

  const removeFromCart = async (id) => {
    await removeCart(id);
    await fetchCart();
  };

  const cartCount = cart.reduce((sum, item) => sum + (item.quantity ?? 1), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        addToCart,
        removeFromCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
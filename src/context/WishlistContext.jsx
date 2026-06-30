// context/WishlistContext.jsx
import { createContext, useContext } from "react";
import { useWishlist } from "../hooks/useWishlist";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const wishlist = useWishlist();
  return (
    <WishlistContext.Provider value={wishlist}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlistContext = () => useContext(WishlistContext);
import { useState, useEffect } from "react";
import { getWishlist, addToWishlist, removeFromWishlist } from "../services/wishlist.service";

export function useWishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWishlist = async () => {
    if (!localStorage.getItem("token")) {
      setWishlist([]);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const data = await getWishlist();
      // setWishlist(Array.isArray(data) ? data : data.data ?? []);
      setWishlist(Array.isArray(data) ? data : data?.data ?? []);
    } catch (err) {
      setError("Failed to load wishlist.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const add = async (productId) => {
    try {
      await addToWishlist(productId);
      await fetchWishlist();
    } catch (err) {
      setError("Could not add to wishlist.");
    }
  };

  const remove = async (wishlistId) => {
    try {
      await removeFromWishlist(wishlistId);
      setWishlist((prev) => prev.filter((item) => item.id !== wishlistId));
    } catch (err) {
      setError("Could not remove from wishlist.");
    }
  };

  const isInWishlist = (productId) =>
    wishlist.some((item) => item.product?.id === Number(productId));

  const getWishlistId = (productId) =>
    wishlist.find((item) => item.product?.id === Number(productId))?.id;

  return { wishlist, loading, error, add, remove, isInWishlist, getWishlistId, refetch: fetchWishlist };
}
import api from "../api/axios";

export const getWishlist = async () => {
  const res = await api.get("/wishlist");
  return res.data.data;
};

export const addToWishlist = async (productId) => {
  const res = await api.post("/wishlist", { product_id: productId });
  return res.data;
};

export const removeFromWishlist = async (wishlistId) => {
  const res = await api.delete(`/wishlist/${wishlistId}`);
  return res.data;
};
import api from "../api/axios";

export const getCart = () => api.get("/cart");

export const addToCart = (productId, quantity = 1) =>
  api.post("/cart", { product_id: productId, quantity });

export const updateCart = (id, quantity) =>
  api.put(`/cart/${id}`, { quantity }).catch((err) => { throw err; });

export const removeCart = (id) =>
  api.delete(`/cart/${id}`).catch((err) => { throw err; });
import api from "../api/axios";

export const getProducts = async (filters = {}) => {
    const params = new URLSearchParams();

    if (filters.search) params.append('search', filters.search);
    if (filters.category_id) params.append('category_id', filters.category_id);
    if (filters.sort) params.append('sort', filters.sort);
    if (filters.page) params.append('page', filters.page);

    const res = await api.get(`/products?${params.toString()}`);
    return res.data;
};

export const getNewArrivals = async () => {
    const res = await api.get('/products/new-arrivals');
    return res.data
}

export const getProduct = async (slug) => {
    const res = await api.get(`/products/${slug}`)
    return res.data.data
}
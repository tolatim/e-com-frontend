import api from "../api/axios";

export const getProducts = async () => {
    const {data} = await api.get('/products');
    return data.data
}
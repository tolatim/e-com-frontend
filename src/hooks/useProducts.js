import { useEffect, useState } from "react";
import { getProducts } from "../services/product.service";

export default function useProducts(filters = {}) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const data = await getProducts(filters);
            setProducts(data.data);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [JSON.stringify(filters)]); // re-fetch when filters change

    return { products, loading, error, refreshProducts: fetchProducts };
}
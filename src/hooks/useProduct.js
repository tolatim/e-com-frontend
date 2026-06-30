import { useEffect, useState } from "react";
import { getProduct } from "../services/product.service";

export default function useProduct(slug) {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!slug) return;
        const fetch = async () => {
            try {
                setLoading(true);
                const data = await getProduct(slug);
                setProduct(data);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, [slug]);

    return { product, loading, error };
}
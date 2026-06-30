import { useState, useEffect } from "react";
import api from "../api/axios";

export function useCollection(slug) {
  const [collection, setCollection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!slug) return;
    let active = true;

    const fetchCollection = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/collections/${slug}`);
        if (active) setCollection(data.data ?? data);
      } catch (err) {
        if (active) setError(err);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchCollection();
    return () => {
      active = false;
    };
  }, [slug]);

  return { collection, loading, error };
}
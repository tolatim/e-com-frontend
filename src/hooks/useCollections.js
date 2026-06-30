import { useState, useEffect } from "react";
import api from "../api/axios";

export function useCollections() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    const fetchCollections = async () => {
      try {
        setLoading(true);
        const { data } = await api.get("/collections");
        if (active) setCollections(data.data ?? data);
      } catch (err) {
        if (active) setError(err);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchCollections();
    return () => {
      active = false;
    };
  }, []);

  return { collections, loading, error };
}
import { useEffect, useMemo, useState } from "react";
import { productsAPI, type Product } from "../../api/client";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        setLoading(true);
        setError("");
        const r = await productsAPI.list();
        if (!mounted) return;
        setProducts(r.data);
      } catch (e: unknown) {
        if (!mounted) return;
        setError(e instanceof Error ? e.message : "Failed to load products");
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const featuredProducts = useMemo(
    () => products.filter((p) => !!p.featured),
    [products]
  );

  return { products, featuredProducts, loading, error };
}


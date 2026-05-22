import ProductsGrid from "../components/products/ProductsGrid";
import { useProducts } from "../components/products/useProducts";

export default function FeaturedProductsSection() {
  const { featuredProducts, loading, error } = useProducts();

  if (loading) {
    return <div className="text-center text-outline py-24">Loading featured products...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500 py-24">{error}</div>;
  }

  return <ProductsGrid products={featuredProducts} />;
}


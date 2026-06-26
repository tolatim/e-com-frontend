import ProductSlider from "./ProductSlider";
import useProducts from "../../hooks/useProducts";
function ProductList() {
  const { products, loading, error } = useProducts();

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>Failed to load products.</p>;
  }

  const handleAddToCart = (product) => {
    console.log("Added to cart:", product);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">
            New Arrivals
          </h2>

          <p className="text-slate-500 mt-3">
            Discover the best shoes for performance and style
          </p>
        </div>

        {/* Content */}
        <div className="rounded-3xl bg-white shadow-xl p-6 md:p-10 border border-slate-100">
          <ProductSlider products={products} />
        </div>

      </div>
    </section>
  );
}

export default ProductList;
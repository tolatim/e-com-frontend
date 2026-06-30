import useProducts from "../../hooks/useProducts";
import ProductSlider from "./ProductSlider";

function ProductList({ filters }) {
  const { products, loading, error } = useProducts(filters);

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-10">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-72 bg-gray-100 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (error) {
    return <p className="text-center text-red-500 py-20">Failed to load products.</p>;
  }

  return (
    <section className="py-4 bg-gradient-to-b from-slate-50 to-white">
      <div className="rounded-3xl bg-white shadow-xl p-6 md:p-10 border border-slate-100">
        <ProductSlider products={products} />
      </div>
    </section>
  );
}

export default ProductList;
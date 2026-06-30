import { useParams } from "react-router-dom";
import { useCollection } from "../hooks/useCollection";
import ProductCard from "../components/products/ProductCard";

function CollectionPage() {
  const { slug } = useParams();
  const { collection, loading, error } = useCollection(slug);

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-10">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-72 bg-gray-100 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (error || !collection) {
    return (
      <p className="text-center text-red-500 py-20">
        Collection not found.
      </p>
    );
  }

  return (
    <section className="py-10 bg-white">
      <div className="max-w-screen-2xl mx-auto px-6">
        {/* Hero */}
        <div className="relative h-72 rounded-3xl overflow-hidden mb-10">
          <img
            src={collection.image_url}
            alt={collection.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-8">
            <h1 className="text-4xl font-bold text-white">{collection.name}</h1>
            <p className="text-gray-200 mt-2 max-w-xl">{collection.description}</p>
          </div>
        </div>

        {/* Products */}
        {collection.products?.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {collection.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-400 py-20">
            No products in this collection yet.
          </p>
        )}
      </div>
    </section>
  );
}

export default CollectionPage;
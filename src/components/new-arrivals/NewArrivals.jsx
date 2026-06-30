// components/NewArrivals.jsx
import { motion } from "framer-motion";
import useNewArrivals from "../../hooks/useNewArrivals";
import NewArrivalCard from "./NewArrivalCard";

export default function NewArrivals() {
  const { products, loading, error } = useNewArrivals();

  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">New Arrivals</h2>
        <p className="text-gray-400 text-sm mt-1">Fresh drops, just landed</p>
      </div>

      {/* States */}
      {loading && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-72 bg-gray-100 rounded-2xl animate-pulse" />
          ))}
        </div>
      )}

      {error && (
        <p className="text-red-500 text-sm">Failed to load new arrivals.</p>
      )}

      {/* Grid */}
      {!loading && !error && (
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <NewArrivalCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      )}

      {!loading && !error && products.length === 0 && (
        <p className="text-gray-400 text-sm">No new arrivals yet.</p>
      )}
    </section>
  );
}
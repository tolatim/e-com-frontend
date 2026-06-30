import CollectionCard from "./CollectionCard";
import { useCollections } from "../../hooks/useCollections";

function CollectionGrid() {
  const { collections, loading, error } = useCollections();

  if (loading) {
    return (
      <section className="py-24 bg-slate-100">
        <div className="max-w-screen-2xl mx-auto pl-6 pr-6 lg:pr-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-[280px] bg-gray-200 rounded-2xl animate-pulse" />
          ))}
        </div>
      </section>
    );
  }

  if (error || collections.length === 0) {
    return (
      <section className="py-24 bg-slate-100 text-center text-slate-500">
        No collections available right now.
      </section>
    );
  }

  return (
    <section className="px-24 py-24 bg-slate-100">
      <div className="max-w-screen-2xl mx-auto pl-6 pr-6 lg:pr-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="text-emerald-600 uppercase text-sm font-semibold">
              Curated
            </p>
            <h2 className="text-4xl font-bold">Featured Collections</h2>
          </div>
        </div>

        {collections.length >= 3 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <CollectionCard collection={collections[0]} large />
            </div>
            <div className="flex flex-col gap-4">
              <CollectionCard collection={collections[1]} />
              <CollectionCard collection={collections[2]} />
            </div>
            {collections.length > 3 && (
              <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {collections.slice(3).map((c) => (
                  <CollectionCard key={c.id} collection={c} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {collections.map((c) => (
              <CollectionCard key={c.id} collection={c} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default CollectionGrid;
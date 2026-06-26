import CollectionCard from "./CollectionCard";
import { collections } from "../../data/collections";

function CollectionGrid() {
  return (
    <section className="py-24 bg-slate-100">
      <div className="max-w-screen-2xl mx-auto px-6">
        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="text-emerald-600 uppercase text-sm font-semibold">
              Curated
            </p>

            <h2 className="text-4xl font-bold">
              Featured Collections
            </h2>
          </div>

          <button className="font-medium hover:underline">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Large Left Card */}
          <div className="lg:col-span-2">
            <CollectionCard collection={collections[0]} large />
          </div>

          {/* Right Stack */}
          <div className="flex flex-col gap-4">
            <CollectionCard collection={collections[1]} />
            <CollectionCard collection={collections[2]} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CollectionGrid;
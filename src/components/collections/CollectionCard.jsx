import { Link } from "react-router-dom";

function CollectionCard({ collection, large = false }) {
  return (
    <Link
      to={`/collections/${collection.slug}`}
      className={`relative block overflow-hidden rounded-2xl group cursor-pointer bg-slate-200 ${
        large ? "h-[520px]" : "h-[280px]"
      }`}
    >
      <img
        src={collection.image_url}
        alt={collection.name}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/30" />

      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <h3
          className={`font-bold transition-transform duration-500 group-hover:-translate-y-1 ${
            large ? "text-3xl" : "text-xl"
          }`}
        >
          {collection.name}
        </h3>

        <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
          <div className="overflow-hidden">
            <p className="mt-2 text-sm text-gray-200 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
              {collection.description}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-150">
              Explore Series
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default CollectionCard;
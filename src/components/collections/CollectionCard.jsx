function CollectionCard({ collection, large = false }) {
    const collection_hover = 'overflow-hidden max-h-0 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100'
    return (
        <div
            className={`
        relative overflow-hidden rounded-2xl group cursor-pointer
        ${large ? "h-[520px]" : "h-[250px]"}
      `}
        >
            <img
                src={collection.image}
                alt={collection.title}
                className="
          w-full h-full object-cover
          transition-transform duration-700
          group-hover:scale-110
        "
            />

            <div className="absolute inset-0 bg-black/40" />

            <div className="absolute bottom-6 left-6 text-white">
                <h3
                    className={`
            font-bold
            ${large ? "text-3xl" : "text-2xl"}
          `}
                >
                    {collection.title}
                </h3>
                <div className={collection_hover}>
                    <p className="mt-2 text-gray-200">
                        {collection.description}
                    </p>

                    <button className="mt-4 font-semibold">
                        Explore Series →
                    </button>
                </div>

            </div>
        </div>
    );
}

export default CollectionCard;
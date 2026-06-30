import { useWishlist } from "../hooks/useWishlist";
import WishlistItem from "../components/wishlist/WishlistItem";
import WishlistEmpty from "../components/wishlist/WishlistEmpty";
import { useWishlistContext } from "../context/WishlistContext";

function WishlistPage() {
  const { wishlist, loading, error, remove } = useWishlistContext();

  if (loading) return (
    <div className="container mx-auto px-4 py-16 text-center text-gray-400">
      Loading your wishlist...
    </div>
  );

  if (error) return (
    <div className="container mx-auto px-4 py-16 text-center text-red-500">
      {error}
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-8">
        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Your saved items</p>
        <h1 className="text-2xl font-medium">Wishlist
          <span className="ml-2 text-base font-normal text-gray-400">({wishlist.length})</span>
        </h1>
      </div>

      {wishlist.length === 0 ? (
        <WishlistEmpty />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {wishlist.map((item) => (
            <WishlistItem key={item.id} item={item} onRemove={remove} />
          ))}
        </div>
      )}
    </div>
  );
}

export default WishlistPage;
import { useWishlistContext } from "../../context/WishlistContext";

function WishlistButton({ productId }) {
  const { isInWishlist, getWishlistId, add, remove } =  useWishlistContext();
  const inList = isInWishlist(productId);

  const toggle = () => {
    if (inList) {
      remove(getWishlistId(productId));
    } else {
      add(productId);
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={inList ? "Remove from wishlist" : "Add to wishlist"}
      className={`w-8 h-8 rounded-full border flex items-center justify-center transition text-sm
        ${inList
          ? "bg-red-50 border-red-200 text-red-500"
          : "bg-white border-gray-200 text-gray-400 hover:text-red-400 hover:border-red-200"
        }`}
    >
      {inList ? "♥" : "♡"}
    </button>
  );
}

export default WishlistButton;
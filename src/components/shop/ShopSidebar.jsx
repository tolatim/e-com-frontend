import { useState } from "react";

function ShopSidebar({ onFilterChange }) {
  const [category, setCategory] = useState("all");
  const [price, setPrice] = useState(500);

  const handleFilter = (type, value) => {
    if (onFilterChange) {
      onFilterChange({ type, value });
    }
  };

  return (
    <aside className="w-full md:w-64 bg-white p-4 rounded-xl shadow-md">
      
      {/* Title */}
      <h2 className="text-xl font-bold mb-4">
        Filters
      </h2>

      {/* Category */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Category</h3>

        <div className="space-y-2">
          {["all", "shoes", "clothes", "electronics"].map((cat) => (
            <label key={cat} className="flex items-center gap-2">
              <input
                type="radio"
                name="category"
                checked={category === cat}
                onChange={() => {
                  setCategory(cat);
                  handleFilter("category", cat);
                }}
              />
              {cat}
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">
          Price: ${price}
        </h3>

        <input
          type="range"
          min="0"
          max="1000"
          value={price}
          onChange={(e) => {
            setPrice(e.target.value);
            handleFilter("price", e.target.value);
          }}
          className="w-full"
        />
      </div>

      {/* Stock */}
      <div className="mb-6">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            onChange={(e) =>
              handleFilter("inStock", e.target.checked)
            }
          />
          In Stock Only
        </label>
      </div>

      {/* Discount */}
      <div>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            onChange={(e) =>
              handleFilter("discount", e.target.checked)
            }
          />
          Discount Products
        </label>
      </div>
    </aside>
  );
}

export default ShopSidebar;
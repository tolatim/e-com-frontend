import { useState, useEffect, useMemo } from "react";
import ProductList from "../components/products/ProductList";
import useCategories from "../hooks/useCategories";
import { Search, X, ChevronDown, ArrowUpDown, Tag } from "lucide-react";

function Shop() {
  const [searchInput, setSearchInput] = useState("");
  const [filters, setFilters] = useState({
    search: "",
    category_id: "",
    sort: "",
  });
  const { categories } = useCategories();

  // Debounce search input -> filters.search
  useEffect(() => {
    const timeout = setTimeout(() => {
      setFilters((prev) => ({ ...prev, search: searchInput }));
    }, 400);
    return () => clearTimeout(timeout);
  }, [searchInput]);

  const hasActiveFilters = filters.search || filters.category_id || filters.sort;

  const clearFilters = () => {
    setSearchInput("");
    setFilters({ search: "", category_id: "", sort: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Filter Bar */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex flex-wrap items-center gap-3">

          {/* Search */}
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search products..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 transition-shadow"
            />
          </div>

          <div className="h-6 w-px bg-gray-200 hidden sm:block" />

          {/* Category */}
          <div className="relative w-56">
            <Tag
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <select
              value={filters.category_id}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, category_id: e.target.value }))
              }
              className="appearance-none w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-lg text-sm bg-white
    focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 transition cursor-pointer"
            >
              <option value="">Category: All</option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
          </div>

          {/* Sort */}
          <div className="relative w-56">
            {/* Left icon */}
            <ArrowUpDown
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={filters.sort}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, sort: e.target.value }))
              }
              className="appearance-none w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-white
    focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 transition cursor-pointer"
            >
              <option value="">Sort: Latest</option>
              <option value="price_asc" >Price: Low → High</option>
              <option value="price_desc">Price: High → Low</option>
              <option value="name_asc">Name: A → Z</option>
              <option value="name_desc">Name: Z → A</option>
            </select>

            {/* Right dropdown icon */}
            <ChevronDown
              size={16}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
          </div>

          {/* Clear filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-500 transition-colors ml-auto"
            >
              <X size={14} />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Products */}
      <div className="flex-1 min-w-0">
        <ProductList filters={filters} />
      </div>
    </div>
  );
}

export default Shop;
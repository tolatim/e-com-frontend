import ShopSidebar from "@/components/shop/ShopSidebar";
import ProductList from "../components/products/ProductList";
import { useState } from "react";

function Shop() {
  const [filters, setFilters] = useState({});

  const handleFilterChange = (filter) => {
    console.log("Filter changed:", filter);
    setFilters(filter);
  };

  return (
    <div className="container mx-auto px-4 py-10">

      <div className="flex flex-col md:flex-row gap-6">

        {/* Sidebar */}
        <aside className="w-full md:w-64">
          <ShopSidebar onFilterChange={handleFilterChange} />
        </aside>

        {/* Products */}
        <div className="flex-1">
          <ProductList filters={filters} />
        </div>

      </div>

    </div>
  );
}

export default Shop;
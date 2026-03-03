import React from "react";

const FilterSideBar = ({ filters, setFilters, availableBrands }) => {
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setFilters({ maxPrice: 2000, selectedBrands: [] });
  };

  return (
    <aside className="sticky top-24 space-y-8 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
      <div className="flex justify-between items-center border-b pb-4">
        <h2 className="font-bold text-lg">Filters</h2>
        <button
          onClick={handleReset}
          className="text-xs text-blue-600 hover:underline"
        >
          Reset All
        </button>
      </div>
      <div>
        <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-500 mb-4">
          Max Price: <span className="text-gray-900">${filters.maxPrice}</span>
        </h3>
        <input
          type="range"
          min="0"
          max="2000"
          step="5"
          value={filters.maxPrice}
          onChange={(e) =>
            handleFilterChange("maxPrice", Number(e.target.value))
          }
          className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
      </div>
      <div>
        <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-500 mb-4">
          Brands
        </h3>
        <div className="max-h-60 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
          {availableBrands.map((brand) => {
            return (
              <label
                className="flex items-center gap-3 cursor-pointer group"
                key={brand}
              >
                <input
                  type="checkbox"
                  value={brand}
                  checked={filters.selectedBrands?.includes(brand)}
                  onChange={(e) => {
                    const current = filters.selectedBrands || [];
                    const next = e.target.checked
                      ? [...current, brand]
                      : current.filter((item) => item !== brand);
                    handleFilterChange("selectedBrands", next);
                  }}
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                  {brand}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

export default FilterSideBar;

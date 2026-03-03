import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import useFetchProducts from "../hooks/useFetchProducts";
import ProductCard from "../components/product/ProductCard";
import Header from "../components/Header";
import PlpBanner from "../components/PlpBanner";
import BreadCrumbs from "../components/BreadCrumbs";
import ProductCardSkeleton from "../components/ProductCardSkeleton";
import FilterSideBar from "../components/FilterSideBar";

const ProductListing = () => {
  const { categoryName } = useParams();
  const { products = [], isLoading, error } = useFetchProducts(categoryName);

  console.log(products);

  const [filters, setFilters] = useState({
    maxPrice: 2000,
    selectedBrands: [],
  });

  const availableBrands = useMemo(() => {
    return [...new Set(products.map((p) => p.brand).filter(Boolean))].sort();
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesPrice = p.price <= filters.maxPrice;
      const matchesBrand =
        filters.selectedBrands.length === 0 ||
        filters.selectedBrands.includes(p.brand);
      // const matchesRating = (p.rating || 0) >= filters.minRating;
      // const matchesBrand =
      //   filters.selectedBrands.length === 0 ||
      //   filters.selectedBrands.includes(p.brand);

      return matchesPrice & matchesBrand;
    });
  }, [products, filters]);

  const displayTitle = categoryName?.replace(/-/g, " ") || "Products";

  if (error)
    return <div className="text-center p-10 text-red-500">Error: {error}</div>;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PlpBanner title={displayTitle} />

      <div className="product-listing__container max-w-[1400px] w-[90%] mx-auto my-6 flex-grow">
        <BreadCrumbs />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-6">
          <aside className="lg:col-span-1">
            <FilterSideBar
              filters={filters}
              setFilters={setFilters}
              availableBrands={availableBrands}
            />
          </aside>
          <main className="lg:col-span-3">
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {isLoading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <Link
                    to={`/product/${categoryName}/${product.id}`}
                    key={product.id}
                    className="transition-transform duration-200 hover:-translate-y-1"
                  >
                    <ProductCard product={product} />
                  </Link>
                ))
              ) : (
                <div className="col-span-full text-center py-20 bg-gray-50 rounded-lg border-2 border-dashed">
                  <p className="text-gray-500">
                    No products match your filters.
                  </p>
                  <button
                    onClick={() =>
                      setFilters({
                        maxPrice: 2000,
                        selectedBrands: [],
                        minRating: 0,
                      })
                    }
                    className="mt-2 text-blue-600 underline font-medium"
                  >
                    Clear All
                  </button>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProductListing;

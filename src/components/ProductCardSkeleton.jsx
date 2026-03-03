import React from "react";

const ProductCardSkeleton = () => {
  return (
    <div className="border border-gray-200 rounded-lg p-4 animate-pulse">
      {/* Image Placeholder */}
      <div className="bg-gray-300 h-48 w-full rounded-md mb-4"></div>

      {/* Title Placeholder */}
      <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>

      {/* Category/Price Placeholder */}
      <div className="h-4 bg-gray-300 rounded w-1/2"></div>

      {/* Button Placeholder */}
      <div className="mt-4 h-10 bg-gray-300 rounded w-full"></div>
    </div>
  );
};

export default ProductCardSkeleton;

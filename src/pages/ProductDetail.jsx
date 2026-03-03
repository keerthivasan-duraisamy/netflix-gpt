import React, { useCallback, useMemo } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";

import Header from "../components/Header";
import BreadCrumbs from "../components/BreadCrumbs";
import StarRating from "../components/StarRating";
import useProductDetail from "../hooks/useProductDetail";
import { addItem } from "../utils/cartSlice";

// 1. Extracted sub-components for cleaner main render
const LoadingState = () => (
  <div className="p-8 text-center animate-pulse">
    Loading product details...
  </div>
);
const ErrorState = ({ message }) => (
  <div className="p-8 text-center text-red-500" role="alert">
    Error: {message || "Product not found"}
  </div>
);

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { product, isLoading, error } = useProductDetail(id);

  // 2. Memoized event handler to prevent unnecessary re-renders if passed to children
  const handleAddToCart = useCallback(() => {
    if (product) {
      dispatch(addItem(product));
    }
  }, [dispatch, product]);

  // 3. Early returns for clean main JSX
  if (isLoading) return <LoadingState />;
  if (error || !product) return <ErrorState message={error} />;

  // 4. Safe destructuring with defaults
  const {
    images = [],
    title = "Unknown Product",
    description = "No description available.",
    price = 0,
    shippingInformation = "Standard shipping",
    rating = 0,
  } = product;

  const mainImage = images[0] || "placeholder.jpg";

  return (
    <div className="product-page">
      <Header />
      <BreadCrumbs />

      <main className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8 lg:gap-32 justify-center">
        {/* Media Section */}
        <section className="flex-1 max-w-xl" aria-label="Product Images">
          <img
            src={mainImage}
            alt={`Image of ${title}`}
            className="w-full rounded-lg shadow-md object-cover aspect-square"
            loading="eager"
          />
        </section>

        {/* Content Section */}
        <article className="flex-1 space-y-6">
          <header className="space-y-2">
            <h1 className="text-3xl font-bold uppercase tracking-tight text-gray-900">
              {title}
            </h1>
            <StarRating rating={rating} />
          </header>

          <div className="space-y-4">
            <p className="text-gray-600 leading-relaxed">{description}</p>

            <div className="bg-blue-50 p-4 rounded-md inline-block w-full">
              <p className="text-sm font-medium text-blue-800">
                🚚 Shipping: {shippingInformation}
              </p>
            </div>

            <h3 className="text-3xl font-bold text-green-700">
              ${price.toLocaleString()}
            </h3>
          </div>

          <button
            className="w-full md:w-auto bg-black text-white px-12 py-4 rounded-md 
                       hover:bg-gray-800 active:scale-95 transition-all font-semibold"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </article>
      </main>
    </div>
  );
};

export default ProductDetail;

import { Currency, DollarSign } from "lucide-react";
import React from "react";

const ProductCard = ({ product }) => {
  const { title, images, price } = product;
  return (
    <div className="group relative bg-white border border-gray-100 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-blue-100 h-full flex flex-col">
      <div className="relative aspect-square overflow-hidden bg-gray-50 p-6">
        <img
          src={images[0]}
          alt={title}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-5 flex flex-col flex-grow text-center">
        <h2 className="text-sm md:text-base font-bold uppercase tracking-tight text-gray-800 line-clamp-1 mb-1">
          {title}
        </h2>
        <div className="mt-auto">
          <p className="text-lg font-black text-blue-600 mb-3">
            <span>{"$" + price.toLocaleString()}</span>
          </p>

          <div className="inline-block w-full py-2.5 px-4 bg-gray-900 text-white text-xs font-bold uppercase rounded-lg opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
            View Details
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

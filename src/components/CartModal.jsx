import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const CartModal = ({ isOpen, onClose, handleRemoveItem }) => {
  const cart = useSelector((store) => store.cart);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => (document.body.style.overflow = "unset");
  }, [isOpen]);

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div
        className="fixed inset-0 bg-black/50 transition-opacity animate-in fade-in duration-300"
        onClick={onClose}
      ></div>
      <aside
        className={`
        relative w-full max-w-md bg-white h-full shadow-2xl p-6 flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "translate-x-full"}
        animate-in slide-in-from-right
      `}
      >
        <div className="flex items-center justify-between border-b pb-4">
          <h2 className="text-xl font-bold uppercase tracking-tight">
            Your Shopping Bag
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto mt-6 space-y-6">
          {cart.items.length === 0 ? (
            <p className="text-center text-gray-500 mt-10">
              Your cart is empty.
            </p>
          ) : (
            cart.items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 border-b border-gray-100 pb-4"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{item.title}</h4>
                  <div className="flex justify-between items-center mt-2">
                    <span className="font-bold">{item.price}</span>

                    <button
                      className="text-xs text-red-600 underline hover:text-red-800"
                      onClick={() => {
                        handleRemoveItem(item.id);
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
};

export default CartModal;

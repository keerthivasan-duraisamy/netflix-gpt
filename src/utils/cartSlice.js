import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: JSON.parse(localStorage.getItem("cartInfo")) || [],
    totalQuantity: 0,
    totalAmount: 0,
  },
  reducers: {
    addItem: (state, action) => {
      const newItem = action.payload;
      if (state.items.length !== 0) {
        state.items.map((item) => {
          if (item.id === newItem.id) {
            console.log("increase quantity");
          } else {
            state.items.push(newItem);
          }
        });
      } else {
        state.items.push(newItem);
      }
      localStorage.setItem("cartInfo", JSON.stringify(state.items));
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    removeAllItems: (state) => {
      state.items = [];
    },
    updateQuantity: () => {
      alert();
    },
  },
});

export const { addItem, removeItem, removeAllItems, updateQuantity } =
  cartSlice.actions;
export default cartSlice.reducer;

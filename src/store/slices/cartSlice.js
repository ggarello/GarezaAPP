import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: {}, // { [productId]: { product, quantity, subtotal } }
  total: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const id = product.id;

      if (!state.items[id]) {
        state.items[id] = { product, quantity: 1, subtotal: product.price };
      } else {
        state.items[id].quantity += 1;
        state.items[id].subtotal += product.price;
      }

      state.total += product.price;
    },

    removeFromCart: (state, action) => {
      const id = action.payload;
      const item = state.items[id];
      if (!item) return;

      state.total -= item.product.price;

      if (item.quantity === 1) {
        delete state.items[id];
      } else {
        item.quantity -= 1;
        item.subtotal -= item.product.price;
      }
    },

    clearCart: (state) => {
      state.items = {};
      state.total = 0;
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

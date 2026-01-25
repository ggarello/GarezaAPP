import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  list: [], // [{ id, createdAt, total, items: [{product, quantity, subtotal}] }]
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    addOrder: {
      reducer: (state, action) => {
        state.list.unshift(action.payload);
      },
      prepare: (orderData) => {
        return {
          payload: {
            id: nanoid(),
            createdAt: new Date().toISOString(),
            ...orderData,
          },
        };
      },
    },
    clearOrders: (state) => {
      state.list = [];
    },
  },
});

export const { addOrder, clearOrders } = ordersSlice.actions;
export default ordersSlice.reducer;

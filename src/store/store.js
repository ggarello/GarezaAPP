import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";
import ordersReducer from "./slices/ordersSlice";
import authReducer from "./slices/authSlice";
import { shopApi } from "../services/shopService";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    orders: ordersReducer,
    auth: authReducer,

    [shopApi.reducerPath]: shopApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(shopApi.middleware),
});

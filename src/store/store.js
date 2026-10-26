import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./features/cartSlice";

// Central Redux store. Add more slices here as the application grows.
export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

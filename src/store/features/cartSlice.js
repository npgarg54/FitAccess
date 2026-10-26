import { createSlice } from "@reduxjs/toolkit";

// Restore the saved cart when the app starts. Invalid or missing data falls back to an empty cart.
function loadCart() {
  try {
    const saved = localStorage.getItem("fitaccess_cart");
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: loadCart() },
  reducers: {
    addItem(state, action) {
      const product = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }
    },
    changeItemQuantity(state, action) {
      const { id, amount } = action.payload;
      const item = state.items.find((entry) => entry.id === id);
      if (item) item.quantity = Math.max(0, item.quantity + amount);
      state.items = state.items.filter((entry) => entry.quantity > 0);
    },
    removeItem(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearCart(state) {
      state.items = [];
    },
    replaceCart(state, action) {
      state.items = Array.isArray(action.payload) ? action.payload : [];
    },
  },
});

export const { addItem, changeItemQuantity, removeItem, clearCart, replaceCart } = cartSlice.actions;
export default cartSlice.reducer;

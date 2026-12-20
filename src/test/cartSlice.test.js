import { describe, it, expect } from "vitest";
import cartReducer, {
  addItem,
  changeItemQuantity,
  removeItem,
  clearCart,
} from "../store/features/cartSlice";

describe("cartSlice (Redux Toolkit)", () => {
  const sampleProduct = {
    id: "prod-1",
    name: "FitAccess Pro Hydro Whey (2kg)",
    price: 4299,
    image: "whey.jpg",
  };

  it("adds a new item and increments quantity when added again", () => {
    let state = cartReducer(undefined, addItem(sampleProduct));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);

    state = cartReducer(state, addItem(sampleProduct));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(2);
  });

  it("updates quantity and removes item when quantity drops to zero", () => {
    let state = cartReducer(undefined, addItem(sampleProduct));
    state = cartReducer(state, changeItemQuantity({ id: "prod-1", amount: 2 }));
    expect(state.items[0].quantity).toBe(3);

    state = cartReducer(state, changeItemQuantity({ id: "prod-1", amount: -3 }));
    expect(state.items).toHaveLength(0);
  });

  it("removes a specific item and clears the cart", () => {
    let state = cartReducer(undefined, addItem(sampleProduct));
    state = cartReducer(state, addItem({ id: "prod-2", name: "Tee", price: 899 }));
    state = cartReducer(state, removeItem("prod-1"));
    expect(state.items.map((i) => i.id)).toEqual(["prod-2"]);

    state = cartReducer(state, clearCart());
    expect(state.items).toEqual([]);
  });
});

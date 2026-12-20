# Redux Toolkit integration (FitAccess Phase 2)

The shopping cart now uses Redux Toolkit. The rest of the app's shared state continues to use the existing React Context API.

## Files added

- `src/store/features/cartSlice.js` — cart state and reducers (`addItem`, `changeItemQuantity`, `removeItem`, `clearCart`, `replaceCart`).
- `src/store/store.js` — creates the Redux store with `configureStore`.

## Files updated

- `src/main.jsx` — wraps the app in React Redux's `<Provider store={store}>`.
- `src/context/AppContext.jsx` — uses `useSelector` to read the cart and `useDispatch` to dispatch cart actions. Existing cart persistence, checkout, wallet, order history, and cart notifications remain connected.
- `package.json` — adds `@reduxjs/toolkit` and `react-redux`.

## Run the project

From the `FitAccess-Phase2` directory:

```bash
npm install
npm run dev
```

If dependencies were already installed before this update, run `npm install` once to install Redux Toolkit and React Redux.

## How to explain it in evaluation

1. **Slice:** `createSlice()` defines the cart's initial state and reducers in `src/store/features/cartSlice.js`.
2. **Store:** `configureStore()` registers the cart reducer in `src/store/store.js`.
3. **Provider:** `src/main.jsx` makes the store available to the React component tree.
4. **Read state:** `useSelector((state) => state.cart.items)` reads the cart from Redux.
5. **Update state:** `useDispatch()` sends actions such as `addItem(product)` and `changeItemQuantity({ id, amount })` to the reducers.
6. **Context vs Redux:** Context remains responsible for other app-wide data such as the user, bookings, theme, and reviews. Redux Toolkit now manages the cart, demonstrating both approaches in one project.

The application is a frontend demo. Redux Toolkit manages client-side state; it does not add a backend or real payment processing.

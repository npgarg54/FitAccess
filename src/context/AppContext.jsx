import React, { createContext, useContext, useEffect, useState } from "react";
import { INITIAL_GYMS, INITIAL_PRODUCTS, INITIAL_REVIEWS } from "../data/mockData";

const AppContext = createContext(null);
const readSaved = (key, fallback) => {
  try {
    if (typeof window === "undefined") return fallback;
    const saved = window.localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch { return fallback; }
};

export function AppProvider({ children }) {
  const [cart, setCart] = useState(() => readSaved("fitaccess_cart", []));
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [user, setUser] = useState(() => readSaved("fitaccess_user", null));
  const [bookings, setBookings] = useState(() => readSaved("fitaccess_bookings", []));
  const [attendance, setAttendance] = useState(() => readSaved("fitaccess_attendance", []));
  const [orders, setOrders] = useState(() => readSaved("fitaccess_orders", []));
  const [reviews, setReviews] = useState(() => readSaved("fitaccess_reviews", INITIAL_REVIEWS));
  const [ownerGyms, setOwnerGyms] = useState(() => readSaved("fitaccess_owner_gyms", []));
  const [ownerMemberships, setOwnerMemberships] = useState(() => readSaved("fitaccess_owner_memberships", []));
  const [selectedPlan, setSelectedPlan] = useState(() => readSaved("fitaccess_plan", null));
  const [theme, setTheme] = useState(() => readSaved("fitaccess_theme", "dark"));

  useEffect(() => { localStorage.setItem("fitaccess_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("fitaccess_bookings", JSON.stringify(bookings)); }, [bookings]);
  useEffect(() => { localStorage.setItem("fitaccess_attendance", JSON.stringify(attendance)); }, [attendance]);
  useEffect(() => { localStorage.setItem("fitaccess_orders", JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem("fitaccess_reviews", JSON.stringify(reviews)); }, [reviews]);
  useEffect(() => { localStorage.setItem("fitaccess_owner_gyms", JSON.stringify(ownerGyms)); }, [ownerGyms]);
  useEffect(() => { localStorage.setItem("fitaccess_owner_memberships", JSON.stringify(ownerMemberships)); }, [ownerMemberships]);
  useEffect(() => {
    if (user) localStorage.setItem("fitaccess_user", JSON.stringify(user));
    else localStorage.removeItem("fitaccess_user");
  }, [user]);
  useEffect(() => {
    if (selectedPlan) localStorage.setItem("fitaccess_plan", JSON.stringify(selectedPlan));
    else localStorage.removeItem("fitaccess_plan");
  }, [selectedPlan]);
  useEffect(() => {
    localStorage.setItem("fitaccess_theme", theme);
    document.documentElement.classList.toggle("light-theme", theme === "light");
    document.documentElement.classList.toggle("dark-theme", theme !== "light");
    document.documentElement.style.colorScheme = theme;
  }, [theme]);
  useEffect(() => {
    if (!notice) return undefined;
    const id = window.setTimeout(() => setNotice(""), 3200);
    return () => window.clearTimeout(id);
  }, [notice]);

  const addToCart = (product) => {
    setCart(current => {
      const found = current.find(item => item.id === product.id);
      return found
        ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
    setNotice(`${product.name} added to your cart`);
  };
  const changeQuantity = (id, amount) => setCart(current =>
    current.map(item => item.id === id ? { ...item, quantity: Math.max(0, item.quantity + amount) } : item)
      .filter(item => item.quantity > 0)
  );
  const removeFromCart = (id) => setCart(current => current.filter(item => item.id !== id));
  const clearCart = () => setCart([]);
  const checkoutCart = () => {
    if (!user) { setNotice("Please sign in before checkout"); return false; }
    const total = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    if ((Number(user.walletBalance) || 0) < total) { setNotice("Your wallet balance is too low for this order"); return false; }
    const updatedUser = { ...user, walletBalance: Number(user.walletBalance) - total };
    setUser(updatedUser);
    const order = { id: `ORD-${Date.now()}`, userEmail: user.email, items: cart.map(item => ({ ...item })), total, date: new Date().toLocaleString(), status: "Confirmed" };
    setOrders(current => [order, ...current]);
    setCart([]);
    setCartOpen(false);
    setNotice("Order placed successfully");
    return true;
  };
  const bookGymPass = (gym, date, slot) => {
    if (!user) { setNotice("Please sign in to book a gym pass"); return false; }
    if (!date || date < new Date().toISOString().slice(0, 10)) { setNotice("Choose a valid booking date"); return false; }
    const price = Number(gym.pricePerDay) || 0;
    const usePass = (Number(user.passBalance) || 0) > 0;
    if (!usePass && (Number(user.walletBalance) || 0) < price) { setNotice("Your wallet balance is too low for this booking"); return false; }
    setUser(current => ({ ...current, passBalance: Math.max(0, Number(current.passBalance || 0) - (usePass ? 1 : 0)), walletBalance: Math.max(0, Number(current.walletBalance || 0) - (usePass ? 0 : price)) }));
    const booking = { id: `BK-${Date.now()}`, gymId: gym.id, gymName: gym.name, city: gym.city, date, slot, price: usePass ? 0 : price, status: "Confirmed", userEmail: user.email };
    setBookings(current => [booking, ...current]);
    setNotice(usePass ? "Gym booking confirmed using one pass credit" : "Gym booking confirmed");
    return true;
  };
  const publishGym = gym => { setOwnerGyms(current => [{ ...gym, id: `OWN-GYM-${Date.now()}`, status: "Published", ownerEmail: user?.email }, ...current]); setNotice("Gym listing published"); };
  const removeOwnerGym = id => { setOwnerGyms(current => current.filter(gym => gym.id !== id)); setNotice("Gym listing removed"); };
  const publishMembership = plan => { setOwnerMemberships(current => [{ ...plan, id: `OWN-PLAN-${Date.now()}`, status: "Published", ownerEmail: user?.email }, ...current]); setNotice("Membership published"); };
  const removeOwnerMembership = id => { setOwnerMemberships(current => current.filter(plan => plan.id !== id)); setNotice("Membership removed"); };
  const login = (email, name, role) => {
    const normalizedEmail = String(email || "").trim().toLowerCase();
    const inferredRole = role || (normalizedEmail.includes("owner") ? "owner" : normalizedEmail.includes("admin") ? "admin" : "user");
    const accounts = readSaved("fitaccess_accounts", []);
    const saved = accounts.find(account => String(account.email || "").toLowerCase() === normalizedEmail);
    const nextUser = { ...(saved || {}), email: normalizedEmail, name: saved?.name || name || (inferredRole === "owner" ? "Gym Owner" : inferredRole === "admin" ? "FitAccess Admin" : "FitAccess Member"), role: inferredRole, walletBalance: Number(saved?.walletBalance ?? 1500), passBalance: Number(saved?.passBalance ?? 0), isLoggedIn: true };
    setUser(nextUser);
    localStorage.setItem("fitaccess_role", inferredRole);
    setNotice("Signed in successfully");
    return nextUser;
  };
  const register = (profile) => {
    const email = String(profile.email || "").trim().toLowerCase();
    const accounts = readSaved("fitaccess_accounts", []);
    if (accounts.some(account => String(account.email || "").toLowerCase() === email)) { setNotice("An account with this email already exists"); return false; }
    const account = { ...profile, email, role: profile.role || "user", walletBalance: 1500, passBalance: 0, isLoggedIn: true };
    localStorage.setItem("fitaccess_accounts", JSON.stringify([...accounts, account]));
    setUser(account); setNotice("Account created successfully"); return true;
  };
  const logout = () => { setUser(null); setCart([]); setSelectedPlan(null); localStorage.removeItem("fitaccess_role"); setNotice("You have been signed out"); };
  const value = {
    cart, setCart, cartOpen, setCartOpen, notice, setNotice, user, setUser, theme, setTheme,
    bookings, setBookings, attendance, setAttendance, orders, setOrders, reviews, setReviews,
    ownerGyms, setOwnerGyms, ownerMemberships, setOwnerMemberships, selectedPlan, setSelectedPlan,
    addToCart, changeQuantity, removeFromCart, clearCart, checkoutCart, bookGymPass, login, register, logout,
    publishGym, removeOwnerGym, publishMembership, removeOwnerMembership, logout,
    gyms: INITIAL_GYMS, products: INITIAL_PRODUCTS,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within an AppProvider");
  return context;
}

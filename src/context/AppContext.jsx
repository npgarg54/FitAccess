/* AppContext.jsx: Shared app state, local demo persistence, account data, bookings, and authorization checks. */
import React, { createContext, useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addItem,
  changeItemQuantity,
  removeItem,
  clearCart as clearReduxCart,
  replaceCart,
} from "../store/features/cartSlice";
import {
  INITIAL_GYMS,
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
} from "../data/mockData";
import {
  fetchGyms,
  fetchProducts,
  fetchReviews,
  fetchBookings,
  fetchAttendance,
  loginUserApi,
  registerUserApi,
  createBookingApi,
  updateBookingStatusApi,
  createAttendanceApi,
  createReviewApi,
} from "../services/api";

const AppContext = createContext();
// Safely parse one localStorage value and return a fallback if storage is empty or malformed.
function readSaved(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

// One-time demo reset: remove stale local records from earlier testing and seed two linked owner listings.
// This is a browser-only classroom demo, not production persistence.
// Seed the small demo catalog once so repeat renders do not erase the user's ongoing work.
function initializeCleanDemoData() {
  const version = "fitaccess_demo_seed_v3";
  if (localStorage.getItem(version) === "ready") return;
  [
    "fitaccess_cart",
    "fitaccess_bookings",
    "fitaccess_attendance",
    "fitaccess_orders",
    "fitaccess_transactions",
    "fitaccess_owner_gyms",
    "fitaccess_owner_memberships",
    "fitaccess_plan",
    "fitaccess_user",
    "fitaccess_role",
    "fitaccess_accounts",
    "fitaccess_reviews",
  ].forEach((key) => localStorage.removeItem(key));
  const demoGyms = [
    {
      id: "demo-gym-iron-temple",
      name: "Iron Temple Fitness",
      type: "Strength & Conditioning",
      city: "Mumbai",
      area: "Bandra West",
      address: "42 Linking Road, Bandra West",
      rating: 4.9,
      reviewsCount: 86,
      pricePerDay: 250,
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
      amenities: ["Free weights", "Locker room", "Cardio zone"],
      timing: "06:00 AM - 10:00 PM",
      featured: true,
      status: "Published",
      ownerEmail: "owner@test.com",
    },
    {
      id: "demo-gym-pulse-yard",
      name: "Pulse Yard Gym",
      type: "Functional Fitness",
      city: "Mumbai",
      area: "Andheri East",
      address: "18 Metro Link Road, Andheri East",
      rating: 4.7,
      reviewsCount: 54,
      pricePerDay: 200,
      image:
        "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80",
      amenities: ["Functional training", "Showers", "Personal training"],
      timing: "06:30 AM - 09:30 PM",
      featured: false,
      status: "Published",
      ownerEmail: "owner@test.com",
    },
  ];
  const demoPlans = [
    {
      id: "demo-plan-starter",
      name: "Iron Temple Starter",
      price: 999,
      duration: "Monthly",
      description: "A simple monthly plan for consistent training.",
      perks: ["Gym floor access", "Locker room", "QR entry"],
      status: "Published",
      ownerEmail: "owner@test.com",
      gymId: "demo-gym-iron-temple",
      gymName: "Iron Temple Fitness",
    },
    {
      id: "demo-plan-performance",
      name: "Pulse Yard Performance",
      price: 1999,
      duration: "Monthly",
      description: "Extra support for strength and conditioning goals.",
      perks: ["All equipment", "Group classes", "QR entry"],
      status: "Published",
      ownerEmail: "owner@test.com",
      gymId: "demo-gym-pulse-yard",
      gymName: "Pulse Yard Gym",
    },
  ];
  localStorage.setItem("fitaccess_owner_gyms", JSON.stringify(demoGyms));
  localStorage.setItem(
    "fitaccess_owner_memberships",
    JSON.stringify(demoPlans),
  );
  localStorage.setItem("fitaccess_cart", JSON.stringify([]));
  localStorage.setItem("fitaccess_bookings", JSON.stringify([]));
  localStorage.setItem("fitaccess_attendance", JSON.stringify([]));
  localStorage.setItem("fitaccess_orders", JSON.stringify([]));
  localStorage.setItem("fitaccess_transactions", JSON.stringify([]));
  localStorage.setItem("fitaccess_reviews", JSON.stringify(INITIAL_REVIEWS));
  localStorage.setItem(version, "ready");
}

// Owns shared app state and exposes actions to pages through React Context.
export function AppProvider({ children }) {
  initializeCleanDemoData();
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);
  const [cartReady, setCartReady] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("fitaccess_theme") || "dark",
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [user, setUser] = useState(() => readSaved("fitaccess_user", null));
  const [selectedPlan, setSelectedPlan] = useState(() =>
    readSaved("fitaccess_plan", null),
  );
  const [bookings, setBookings] = useState(() =>
    readSaved("fitaccess_bookings", []),
  );
  const [attendance, setAttendance] = useState(() =>
    readSaved("fitaccess_attendance", []),
  );
  const [gyms, setGyms] = useState(() =>
    INITIAL_GYMS.map((g) =>
      g.type === "Owned" ? { ...g, ownerEmail: "owner@test.com" } : g,
    ),
  );
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [apiLoading, setApiLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [apiConnected, setApiConnected] = useState(false);
  const [reviews, setReviews] = useState(() => {
    const saved = readSaved("fitaccess_reviews", []);
    if (!Array.isArray(saved) || saved.length === 0) return INITIAL_REVIEWS;
    const map = new Map();
    INITIAL_REVIEWS.forEach((r) => map.set(r.id, r));
    saved.forEach((r) => map.set(r.id, { ...map.get(r.id), ...r }));
    return Array.from(map.values());
  });
  const [orders, setOrders] = useState(() => readSaved("fitaccess_orders", []));
  const [transactions, setTransactions] = useState(() =>
    readSaved("fitaccess_transactions", []),
  );
  // Owner-managed listings and customer saved checkout details persist locally for this Phase 2 demo.
  const [ownerGyms, setOwnerGyms] = useState(() =>
    readSaved("fitaccess_owner_gyms", []),
  );
  const [ownerMemberships, setOwnerMemberships] = useState(() =>
    readSaved("fitaccess_owner_memberships", []),
  );

  // Fetch catalog & activity from JSON Server when running; keep local fallback if offline.
  useEffect(() => {
    let active = true;
    const loadFromApi = async () => {
      setApiLoading(true);
      setApiError("");
      try {
        const [apiGyms, apiProducts, apiReviews, apiBookings, apiAttendance] =
          await Promise.all([
            fetchGyms(),
            fetchProducts(),
            fetchReviews(),
            fetchBookings(),
            fetchAttendance(),
          ]);
        if (!active) return;
        if (Array.isArray(apiGyms) && apiGyms.length > 0) setGyms(apiGyms);
        if (Array.isArray(apiProducts) && apiProducts.length > 0)
          setProducts(apiProducts);
        if (Array.isArray(apiReviews) && apiReviews.length > 0)
          setReviews(apiReviews);
        if (Array.isArray(apiBookings) && apiBookings.length > 0) {
          setBookings((prev) => {
            const map = new Map(prev.map((b) => [b.id, b]));
            apiBookings.forEach((b) => map.set(b.id, b));
            return Array.from(map.values());
          });
        }
        if (Array.isArray(apiAttendance) && apiAttendance.length > 0) {
          setAttendance((prev) => {
            const map = new Map(prev.map((a) => [a.id, a]));
            apiAttendance.forEach((a) => map.set(a.id, a));
            return Array.from(map.values());
          });
        }
        setApiConnected(true);
      } catch (err) {
        if (!active) return;
        setApiConnected(false);
        setApiError(
          err.message || "JSON Server offline — using local demo data.",
        );
      } finally {
        if (active) setApiLoading(false);
      }
    };
    loadFromApi();
    return () => {
      active = false;
    };
  }, []);

  // Re-read the cart after the one-time demo initializer has run, then persist Redux changes.
  useEffect(() => {
    dispatch(replaceCart(readSaved("fitaccess_cart", [])));
    setCartReady(true);
  }, [dispatch]);
  useEffect(() => {
    if (!cartReady) return;
    localStorage.setItem("fitaccess_cart", JSON.stringify(cart));
  }, [cart, cartReady]);
  useEffect(() => {
    localStorage.setItem("fitaccess_theme", theme);
    document.documentElement.classList.toggle("light-theme", theme === "light");
    document.documentElement.classList.toggle("dark-theme", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }, [theme]);
  useEffect(() => {
    if (user) localStorage.setItem("fitaccess_user", JSON.stringify(user));
    else localStorage.removeItem("fitaccess_user");
  }, [user]);
  useEffect(() => {
    localStorage.setItem("fitaccess_bookings", JSON.stringify(bookings));
  }, [bookings]);
  useEffect(() => {
    localStorage.setItem("fitaccess_attendance", JSON.stringify(attendance));
  }, [attendance]);
  useEffect(() => {
    localStorage.setItem("fitaccess_reviews", JSON.stringify(reviews));
  }, [reviews]);
  useEffect(() => {
    localStorage.setItem("fitaccess_orders", JSON.stringify(orders));
  }, [orders]);
  useEffect(() => {
    localStorage.setItem(
      "fitaccess_transactions",
      JSON.stringify(transactions),
    );
  }, [transactions]);
  useEffect(() => {
    localStorage.setItem("fitaccess_owner_gyms", JSON.stringify(ownerGyms));
  }, [ownerGyms]);
  useEffect(() => {
    localStorage.setItem(
      "fitaccess_owner_memberships",
      JSON.stringify(ownerMemberships),
    );
  }, [ownerMemberships]);
  useEffect(() => {
    if (selectedPlan)
      localStorage.setItem("fitaccess_plan", JSON.stringify(selectedPlan));
    else localStorage.removeItem("fitaccess_plan");
  }, [selectedPlan]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 3200);
    return () => clearTimeout(timer);
  }, [notice]);

  // Keep each transaction tied to the signed-in account so account history never leaks across users.
  const recordTransaction = (
    type,
    amount,
    description,
    status = "Completed",
  ) => {
    setTransactions((current) => [
      {
        id: `TX-${Date.now()}`,
        userEmail: user?.email,
        type,
        amount: Number(amount),
        description,
        status,
        date: new Date().toLocaleString(),
      },
      ...current,
    ]);
  };
  // Create a local demo account. This is frontend-only; never store real passwords this way in production.
  // Register a new account with clean personal state; no previous signed-in profile is merged.
  const register = (profile) => {
    const email = profile.email.trim().toLowerCase();
    const accounts = readSaved("fitaccess_accounts", []);
    if (
      accounts.some((account) => account.email.toLowerCase() === email) ||
      ["user@test.com", "owner@test.com"].includes(email)
    ) {
      setNotice("An account with this email already exists. Please sign in.");
      return false;
    }
    const account = {
      ...profile,
      email,
      role: profile.role || "user",
      walletBalance: 1500,
      passBalance: 0,
      isLoggedIn: true,
      savedPaymentMethods: [],
      savedAddresses: [],
    };
    localStorage.setItem(
      "fitaccess_accounts",
      JSON.stringify([...accounts, account]),
    );
    // A new user starts with an empty cart and no active plan; other users' records remain stored but scoped.
    dispatch(clearReduxCart());
    setSelectedPlan(null);
    setUser(account);
    localStorage.setItem("fitaccess_role", account.role);
    setNotice("Your FitAccess account has been created!");
    return true;
  };
  // Restore only the account that authenticated; never inherit fields from the last person who used this browser.
  const login = (emailOrUser, name) => {
    const email = (
      typeof emailOrUser === "string" ? emailOrUser : emailOrUser.email
    )
      .trim()
      .toLowerCase();
    const accounts = readSaved("fitaccess_accounts", []);
    const account =
      typeof emailOrUser === "object"
        ? emailOrUser
        : accounts.find((item) => item.email.toLowerCase() === email);
    const role = account?.role || (email.includes("owner") ? "owner" : "user");
    const fallbackName =
      account?.name ||
      name ||
      (role === "owner" ? "Gym Owner" : "FitAccess Member");
    const previous = readSaved("fitaccess_user", null);
    // Reuse saved browser state only when its email matches the account being opened.
    const sameAccountState =
      previous?.email?.toLowerCase() === email ? previous : {};
    const nextUser = {
      ...account,
      ...sameAccountState,
      email,
      role,
      name: fallbackName,
      phone: account?.phone || sameAccountState.phone || "",
      city: account?.city || sameAccountState.city || "",
      age: account?.age || sameAccountState.age || "",
      walletBalance: Number.isFinite(sameAccountState.walletBalance)
        ? sameAccountState.walletBalance
        : Number.isFinite(account?.walletBalance)
          ? account.walletBalance
          : 1500,
      passBalance: Number.isFinite(sameAccountState.passBalance)
        ? sameAccountState.passBalance
        : Number.isFinite(account?.passBalance)
          ? account.passBalance
          : 0,
      savedPaymentMethods:
        sameAccountState.savedPaymentMethods ||
        account?.savedPaymentMethods ||
        [],
      savedAddresses:
        sameAccountState.savedAddresses || account?.savedAddresses || [],
      isLoggedIn: true,
    };
    dispatch(clearReduxCart());
    setSelectedPlan(
      sameAccountState.selectedPlan || account?.selectedPlan || null,
    );
    setUser(nextUser);
    localStorage.setItem("fitaccess_role", role);
    setNotice(`Welcome to FitAccess, ${fallbackName}!`);
  };
  const logout = () => {
    setUser(null);
    dispatch(clearReduxCart());
    setSelectedPlan(null);
    localStorage.removeItem("fitaccess_role");
    setNotice("You have been signed out");
  };

  // Authenticate via JSON Server API first, falling back to local demo accounts if server is offline.
  const loginWithApi = async ({ email, password, role }) => {
    try {
      const apiUser = await loginUserApi({ email, password, role });
      setApiConnected(true);
      login(apiUser);
      return apiUser;
    } catch (err) {
      if (err.message === "Invalid email, password, or account type.")
        throw err;
      // Network error (JSON Server not started): fallback to local demo credentials.
      const cleanEmail = email.trim().toLowerCase();
      const accounts = readSaved("fitaccess_accounts", []);
      const localMatch = accounts.find(
        (item) =>
          item.email.toLowerCase() === cleanEmail &&
          item.password === password &&
          item.role === role,
      );
      if (localMatch) {
        login(localMatch);
        return localMatch;
      }
      const demo =
        role === "user" &&
        cleanEmail === "user@test.com" &&
        password === "password"
          ? {
              email: "user@test.com",
              name: "Arjun Mehta",
              role: "user",
              city: "Mumbai",
              phone: "+91 98765 43210",
              age: 22,
            }
          : role === "owner" &&
              cleanEmail === "owner@test.com" &&
              password === "password"
            ? {
                email: "owner@test.com",
                name: "Iron Temple Gym",
                role: "owner",
                city: "Mumbai",
                phone: "+91 98765 00000",
                age: 35,
              }
            : null;
      if (demo) {
        login(demo);
        return demo;
      }
      throw new Error(
        "Email, password or account type doesn't match. You can use the demo credentials below.",
      );
    }
  };

  // Register via JSON Server API first, falling back to localStorage if server is offline.
  const registerWithApi = async (profile) => {
    try {
      const created = await registerUserApi(profile);
      setApiConnected(true);
      register(created);
      return true;
    } catch (err) {
      if (err.message.includes("already exists")) throw err;
      return register(profile);
    }
  };
  // Update the current profile and mirror editable details into the registered account record.
  const saveProfile = (profile) => {
    setUser((current) => {
      const next = { ...current, ...profile };
      if (next.email) {
        const accounts = readSaved("fitaccess_accounts", []);
        localStorage.setItem(
          "fitaccess_accounts",
          JSON.stringify(
            accounts.map((account) =>
              account.email === next.email
                ? { ...account, ...profile }
                : account,
            ),
          ),
        );
      }
      return next;
    });
    setNotice("Profile details saved");
  };
  // Persist payment labels for this account; the demo stores labels only, never full card data.
  const savePaymentMethods = (methods) => {
    setUser((current) => {
      const next = { ...current, savedPaymentMethods: methods };
      const accounts = readSaved("fitaccess_accounts", []);
      localStorage.setItem(
        "fitaccess_accounts",
        JSON.stringify(
          accounts.map((account) =>
            account.email === next.email
              ? { ...account, savedPaymentMethods: methods }
              : account,
          ),
        ),
      );
      return next;
    });
    setNotice("Payment methods saved on this device");
  };
  // Save delivery addresses against the active account on this browser.
  const saveAddresses = (addresses) => {
    setUser((current) => {
      const next = { ...current, savedAddresses: addresses };
      const accounts = readSaved("fitaccess_accounts", []);
      localStorage.setItem(
        "fitaccess_accounts",
        JSON.stringify(
          accounts.map((account) =>
            account.email === next.email
              ? { ...account, savedAddresses: addresses }
              : account,
          ),
        ),
      );
      return next;
    });
    setNotice("Addresses saved on this device");
  };
  // Attach every owner-created gym to the currently signed-in owner email.
  const publishGym = (gym) => {
    setOwnerGyms((current) => [
      {
        ...gym,
        id: `OWN-GYM-${Date.now()}`,
        status: "Published",
        ownerEmail: user?.email,
      },
      ...current,
    ]);
    setNotice("Gym listing published");
  };
  const removeOwnerGym = (id) => {
    setOwnerGyms((current) => current.filter((gym) => gym.id !== id));
    setNotice("Gym listing removed");
  };
  const publishMembership = (plan) => {
    setOwnerMemberships((current) => [
      {
        ...plan,
        id: `OWN-PLAN-${Date.now()}`,
        status: "Published",
        ownerEmail: user?.email,
      },
      ...current,
    ]);
    setNotice("Membership published");
  };
  const removeOwnerMembership = (id) => {
    setOwnerMemberships((current) => current.filter((plan) => plan.id !== id));
    setNotice("Membership removed");
  };
  // Add demo funds to the current account and record the wallet transaction.
  const topUpWallet = (amount) => {
    const value = Number(amount);
    if (!Number.isFinite(value) || value <= 0)
      return setNotice("Enter a valid top-up amount");
    if (!user) return setNotice("Please sign in before using your wallet");
    setUser((current) => ({
      ...current,
      walletBalance: (current.walletBalance || 0) + value,
    }));
    recordTransaction(
      "Wallet top-up",
      value,
      "Added funds to FitAccess Wallet",
    );
    setNotice(`₹${value.toLocaleString()} added to your demo wallet`);
  };
  // Add a product to cart or increment its existing quantity.
  const addToCart = (product) => {
    dispatch(addItem(product));
    setNotice(`${product.name} added to cart`);
  };
  // Redux reducer updates quantity and removes an item when its quantity reaches zero.
  const changeQuantity = (id, amount) =>
    dispatch(changeItemQuantity({ id, amount }));
  // Remove one selected product through the Redux store.
  const removeFromCart = (id) => dispatch(removeItem(id));
  // Empty the cart after checkout or when starting a different session.
  const clearCart = () => dispatch(clearReduxCart());
  // Validate wallet funds, create a demo order, record payment, and clear the cart.
  const checkoutCart = () => {
    if (!cart.length) return setNotice("Your cart is empty");
    if (!user)
      return setNotice("Please sign in to pay with your FitAccess Wallet");
    const total = cart.reduce(
      (sum, item) => sum + Number(item.price) * item.quantity,
      0,
    );
    if ((user.walletBalance || 0) < total)
      return setNotice(
        `Insufficient wallet balance. Cart total is ₹${total.toLocaleString()}. Please top up your wallet.`,
      );
    setUser((current) => ({
      ...current,
      walletBalance: current.walletBalance - total,
    }));
    const order = {
      id: `ORD-${Date.now()}`,
      userEmail: user.email,
      items: cart.map((item) => ({ ...item })),
      total,
      date: new Date().toLocaleString(),
      status: "Confirmed",
    };
    setOrders((current) => [order, ...current]);
    recordTransaction("Store purchase", total, `Order ${order.id}`);
    dispatch(clearReduxCart());
    setCartOpen(false);
    setNotice(
      `Order placed! ₹${total.toLocaleString()} deducted from your FitAccess Wallet.`,
    );
  };
  // Purchase a membership with demo wallet funds and grant the plan pass credits.
  const choosePlan = (plan) => {
    if (!user) return setNotice("Please sign in to purchase a membership");
    const price = Number(String(plan.price).replace(/[^0-9.]/g, ""));
    const currentBalance = user.walletBalance || 0;
    const reloadAmount =
      currentBalance < price ? price - currentBalance + 500 : 0;
    setUser((current) => ({
      ...current,
      walletBalance: currentBalance + reloadAmount - price,
      activePlan: plan.name,
      planExpiry: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 10),
      passBalance:
        (current.passBalance || 0) +
        (plan.name === "Basic" ? 5 : plan.name === "Pro" ? 15 : 30),
    }));
    if (reloadAmount)
      recordTransaction(
        "Wallet auto top-up",
        reloadAmount,
        `Auto top-up for ${plan.name} membership`,
      );
    recordTransaction("Membership", price, `${plan.name} membership purchased`);
    setSelectedPlan(plan);
    setUser((current) => ({ ...current, selectedPlan: plan }));
    setNotice(
      reloadAmount
        ? `Wallet auto-reloaded by ₹${reloadAmount.toLocaleString()}; ${plan.name} membership activated and ₹${price.toLocaleString()} deducted.`
        : `${plan.name} membership activated. ₹${price.toLocaleString()} paid from wallet.`,
    );
  };
  // Validate and charge a customer booking, then create a pass linked to the selected gym and customer.
  const bookGymPass = (gym, date, slot) => {
    if (!user) {
      setNotice("Please sign in to book a gym pass");
      return false;
    }
    if (!date || date < new Date().toISOString().slice(0, 10)) {
      setNotice("Choose a valid booking date");
      return false;
    }
    const usePass = (user.passBalance || 0) > 0;
    if (!usePass && (user.walletBalance || 0) < gym.pricePerDay) {
      setNotice("Insufficient passes and wallet balance. Please top up.");
      return false;
    }
    setUser((current) => ({
      ...current,
      passBalance: Math.max(0, (current.passBalance || 0) - (usePass ? 1 : 0)),
      walletBalance:
        (current.walletBalance || 0) - (usePass ? 0 : gym.pricePerDay),
    }));
    if (!usePass)
      recordTransaction(
        "Gym pass",
        gym.pricePerDay,
        `Day pass for ${gym.name}`,
      );
    const resolvedOwnerEmail =
      gym.ownerEmail || (gym.type === "Owned" ? "owner@test.com" : null);
    const booking = {
      id: `BK-${Date.now()}`,
      gymId: gym.id,
      gymName: gym.name,
      ownerEmail: resolvedOwnerEmail,
      city: gym.city,
      date,
      slot,
      price: gym.pricePerDay,
      memberName: user.name || "FitAccess Member",
      memberEmail: user.email || "member@example.com",
      status: "Active",
      qrCodeValue: `FIT-${gym.id}-${Date.now()}`,
    };
    setBookings((current) => [booking, ...current]);
    createBookingApi(booking).catch(() => {});
    setNotice(
      `Pass booked for ${gym.name}. ${usePass ? "1 day pass used." : `₹${gym.pricePerDay} deducted from wallet.`}`,
    );
    return true;
  };
  // Only a gym owner who owns the booking's exact gym can verify it. Customers cannot self-check-in.
  const verifyBooking = (bookingId) => {
    if (user?.role !== "owner") {
      setNotice("Only the gym owner can scan and verify a pass.");
      return false;
    }
    const booking = bookings.find((item) => item.id === bookingId);
    const ownsGym =
      ownerGyms.some(
        (gym) => gym.id === booking?.gymId && gym.ownerEmail === user.email,
      ) ||
      gyms.some(
        (gym) => gym.id === booking?.gymId && gym.ownerEmail === user.email,
      );
    if (!booking || !ownsGym || booking.ownerEmail !== user.email) {
      setNotice(
        "Access denied: this pass does not belong to one of your gyms.",
      );
      return false;
    }
    if (booking.status !== "Active") {
      setNotice("This booking has already been checked in or is not active.");
      return false;
    }
    setBookings((current) =>
      current.map((item) =>
        item.id === bookingId ? { ...item, status: "Checked-In" } : item,
      ),
    );
    updateBookingStatusApi(bookingId, "Checked-In").catch(() => {});
    const attendanceRecord = {
      id: `ATT-${Date.now()}`,
      gymId: booking.gymId,
      ownerEmail: user.email,
      gymName: booking.gymName,
      city: booking.city,
      timestamp: new Date().toLocaleString(),
      memberName: booking.memberName || "FitAccess Member",
      memberEmail: booking.memberEmail || "member@example.com",
      bookingId: booking.id,
      status: "Present",
      verificationType: "Owner demo QR verification",
    };
    setAttendance((current) => [attendanceRecord, ...current]);
    createAttendanceApi(attendanceRecord).catch(() => {});
    setNotice(`Access granted at ${booking.gymName}`);
    return true;
  };
  // Add a customer review to the shared demo review list.
  const addReview = (review) => {
    const isMember = !!user;
    const ratingNum = Math.min(5, Math.max(1, Number(review.rating) || 5));
    const newReview = {
      id: `review-${Date.now()}`,
      name: isMember
        ? user.name || "FitAccess Member"
        : review.name?.trim() || "Community Member",
      role: isMember
        ? user.role === "owner"
          ? "Gym Owner & Member"
          : "Verified Member"
        : "Community Guest",
      city: isMember
        ? user.city || review.city || "India"
        : review.city?.trim() || "India",
      rating: ratingNum,
      title:
        review.title?.trim() ||
        (ratingNum >= 5
          ? "Exceptional fitness experience!"
          : "Great workout & facilities"),
      gym: review.gym || "All-Access Pass",
      tag: review.tag || "General",
      comment: review.comment?.trim() || "",
      date: "Just now",
      avatar: isMember
        ? user.avatar ||
          `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80`
        : `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80`,
      verified: isMember,
      helpfulCount: 0,
    };
    setReviews((current) => [newReview, ...current]);
    createReviewApi(newReview).catch(() => {});
    setNotice(
      isMember
        ? "Thanks! Your verified member review has been published."
        : "Thanks! Your review has been added to community experiences.",
    );
    return newReview;
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        addToCart,
        changeQuantity,
        removeFromCart,
        clearCart,
        checkoutCart,
        cartOpen,
        setCartOpen,
        orders,
        transactions,
        theme,
        setTheme,
        notice,
        setNotice,
        user,
        login,
        register,
        loginWithApi,
        registerWithApi,
        logout,
        saveProfile,
        savePaymentMethods,
        saveAddresses,
        topUpWallet,
        selectedPlan,
        choosePlan,
        gyms,
        products,
        reviews,
        addReview,
        apiLoading,
        apiError,
        apiConnected,
        bookings,
        bookGymPass,
        attendance,
        verifyBooking,
        ownerGyms,
        ownerMemberships,
        publishGym,
        removeOwnerGym,
        publishMembership,
        removeOwnerMembership,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
// Expose shared app state to any page or component inside AppProvider.
export function useApp() {
  return useContext(AppContext);
}

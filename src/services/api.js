/* api.js: Simple REST API helpers backed by JSON Server (http://localhost:3001). */
export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!response.ok) {
    throw new Error(`API error (${response.status}): ${response.statusText}`);
  }
  return response.json();
}

// Catalog endpoints
export const fetchGyms = () => request("/gyms");
export const fetchProducts = () => request("/products");
export const fetchReviews = () => request("/reviews");
export const fetchMemberships = () => request("/memberships");
export const fetchBookings = () => request("/bookings");
export const fetchAttendance = () => request("/attendance");

// Authentication endpoints (JSON Server local DB)
export async function loginUserApi({ email, password, role }) {
  const cleanEmail = email.trim().toLowerCase();
  const users = await request(`/users?email=${encodeURIComponent(cleanEmail)}`);
  const match = users.find(
    (u) => u.email.toLowerCase() === cleanEmail && u.password === password && u.role === role
  );
  if (!match) {
    throw new Error("Invalid email, password, or account type.");
  }
  return match;
}

export async function registerUserApi(profile) {
  const cleanEmail = profile.email.trim().toLowerCase();
  const existing = await request(`/users?email=${encodeURIComponent(cleanEmail)}`);
  if (existing.length > 0) {
    throw new Error("An account with this email already exists. Please sign in.");
  }
  const newUser = {
    ...profile,
    id: `user-${Date.now()}`,
    email: cleanEmail,
    role: profile.role || "user",
    walletBalance: 1500,
    passBalance: 0,
    savedPaymentMethods: [],
    savedAddresses: [],
  };
  return request("/users", {
    method: "POST",
    body: JSON.stringify(newUser),
  });
}

// Mutations synced to JSON Server when available
export const createBookingApi = (booking) =>
  request("/bookings", { method: "POST", body: JSON.stringify(booking) });

export const updateBookingStatusApi = (id, status) =>
  request(`/bookings/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });

export const createAttendanceApi = (record) =>
  request("/attendance", { method: "POST", body: JSON.stringify(record) });

export const createReviewApi = (review) =>
  request("/reviews", { method: "POST", body: JSON.stringify(review) });

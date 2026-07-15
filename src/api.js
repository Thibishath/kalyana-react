// Central API service — connects React frontend to Node.js backend

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const getToken = () => localStorage.getItem("kalyana_token");

const headers = (auth = false) => ({
  "Content-Type": "application/json",
  ...(auth && getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
});

// Safe fetch wrapper — NEVER throws, always returns an object
const safeFetch = async (url, options = {}) => {
  try {
    const res = await fetch(url, options);
    const data = await res.json();
    return data;
  } catch (err) {
    // Backend is offline or network error
    console.warn("API unavailable:", err.message);
    return { success: false, message: "Cannot connect to server. Please make sure the backend is running." };
  }
};

// ─── AUTH ─────────────────────────────────────────────────
export const authAPI = {
  register: (data) =>
    safeFetch(`${BASE_URL}/auth/register`, { method: "POST", headers: headers(), body: JSON.stringify(data) }),

  login: (data) =>
    safeFetch(`${BASE_URL}/auth/login`, { method: "POST", headers: headers(), body: JSON.stringify(data) }),

  getMe: () =>
    safeFetch(`${BASE_URL}/auth/me`, { headers: headers(true) }),

  updateProfile: (data) =>
    safeFetch(`${BASE_URL}/auth/profile`, { method: "PUT", headers: headers(true), body: JSON.stringify(data) }),

  changePassword: (data) =>
    safeFetch(`${BASE_URL}/auth/change-password`, { method: "PUT", headers: headers(true), body: JSON.stringify(data) }),
};

// ─── HALLS ────────────────────────────────────────────────
export const hallsAPI = {
  getAll: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return safeFetch(`${BASE_URL}/halls${params ? "?" + params : ""}`);
  },
  getOne: (slug) => safeFetch(`${BASE_URL}/halls/${slug}`),
  getAvailability: (slug) => safeFetch(`${BASE_URL}/halls/${slug}/availability`),
  addReview: (slug, data) =>
    safeFetch(`${BASE_URL}/halls/${slug}/reviews`, { method: "POST", headers: headers(true), body: JSON.stringify(data) }),
};

// ─── BOOKINGS ─────────────────────────────────────────────
export const bookingsAPI = {
  create: (data) =>
    safeFetch(`${BASE_URL}/bookings`, { method: "POST", headers: headers(true), body: JSON.stringify(data) }),

  getMyBookings: () =>
    safeFetch(`${BASE_URL}/bookings/my`, { headers: headers(true) }),

  getByRef: (refId) =>
    safeFetch(`${BASE_URL}/bookings/ref/${refId}`),

  cancel: (id) =>
    safeFetch(`${BASE_URL}/bookings/${id}/cancel`, { method: "PUT", headers: headers(true) }),
};

// ─── ADMIN ────────────────────────────────────────────────
export const adminAPI = {
  getStats: () =>
    safeFetch(`${BASE_URL}/admin/stats`, { headers: headers(true) }),

  getBookings: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return safeFetch(`${BASE_URL}/bookings${query ? "?" + query : ""}`, { headers: headers(true) });
  },

  updateBookingStatus: (id, data) =>
    safeFetch(`${BASE_URL}/bookings/${id}/status`, { method: "PUT", headers: headers(true), body: JSON.stringify(data) }),

  getUsers: () =>
    safeFetch(`${BASE_URL}/admin/users`, { headers: headers(true) }),
};

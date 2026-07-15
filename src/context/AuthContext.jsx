import { createContext, useContext, useState, useEffect } from "react";
import { authAPI } from "../api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [token, setToken]     = useState(localStorage.getItem("kalyana_token") || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restore = async () => {
      try {
        if (token) {
          const res = await authAPI.getMe();
          if (res.success) setUser(res.user);
          else {
            // Token expired or invalid — clear it
            localStorage.removeItem("kalyana_token");
            setToken(null);
          }
        }
      } catch (err) {
        // Backend offline — just clear loading, keep app working
        console.warn("Could not restore session:", err.message);
      } finally {
        // ALWAYS set loading false — never leave app stuck
        setLoading(false);
      }
    };
    restore();
  }, []);

  const login = async (email, password) => {
    try {
      const res = await authAPI.login({ email, password });
      if (res.success) {
        localStorage.setItem("kalyana_token", res.token);
        setToken(res.token);
        setUser(res.user);
      }
      return res;
    } catch (err) {
      return { success: false, message: "Connection failed. Is the backend running?" };
    }
  };

  const register = async (data) => {
    try {
      const res = await authAPI.register(data);
      if (res.success) {
        localStorage.setItem("kalyana_token", res.token);
        setToken(res.token);
        setUser(res.user);
      }
      return res;
    } catch (err) {
      return { success: false, message: "Connection failed. Is the backend running?" };
    }
  };

  const logout = () => {
    localStorage.removeItem("kalyana_token");
    setToken(null);
    setUser(null);
  };

  const updateUser = (updated) => setUser(prev => ({ ...prev, ...updated }));

  return (
    <AuthContext.Provider value={{
      user, token, loading, login, register, logout, updateUser,
      isLoggedIn: !!user,
      isAdmin: user?.role === "admin"
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

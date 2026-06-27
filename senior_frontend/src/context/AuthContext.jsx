import React, { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api/client";


const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function csrf() {
    await api.get("/sanctum/csrf-cookie", {
      headers: {
        "Accept": "text/html"
      }
    });
  }

  async function me() {
    try {
      const res = await api.get("/api/me");
      setCurrentUser(res.data.user);
      return res.data.user;
    } catch {
      setCurrentUser(null);
      return null;
    }
  }

  async function login(email, password) {
    try {
      await csrf(); // ✅ must happen before POST
      const res = await api.post("/api/login", { email, password });
      setCurrentUser(res.data.user);
      return { success: true };

    } catch (err) {
      const msg =
        err?.response?.data?.errors?.email?.[0] ||
        err?.response?.data?.message ||
        "Login failed";
      return { success: false, error: msg };
    }

  }

  async function register(formData) {
    try {
      await csrf();
      const res = await api.post("/api/register", formData);
      setCurrentUser(res.data.user);
      return { success: true };
    } catch (err) {
      const msg = err?.response?.data?.message || "Register failed";
      return { success: false, error: msg };
    }
  }

  async function logout() {
    await api.post("/api/logout");
    setCurrentUser(null);
  }

  useEffect(() => {
    (async () => {
      try {
        await me();
      } finally {
        setLoading(false); // ✅ always stop loading (even if /api/me returns 401)
      }
    })();
  }, []);


  return (
    <AuthContext.Provider
      value={{ currentUser, loading, login, register, logout, me }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

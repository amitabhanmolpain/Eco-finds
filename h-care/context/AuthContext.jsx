"use client";

import { createContext, useState, useEffect, useCallback } from "react";
import axios from "axios";
import { currentUser } from "../src/utils/auth";

const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const emitToast = (message, type = "success") => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("hc_toast", { detail: { message, type } }));
};

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("token");
  });
  const [authUser, setAuthUser] = useState(null);

  const checkAuth = useCallback(async () => {
    const user = await currentUser();
    if (user) {
      setAuthUser(user);
    }
  }, []);

  const login = useCallback(async (state, credentials) => {
    try {
      const { data } = await axios.post(`${backendUrl}/api/auth/${state}`, credentials);

      if (data.success) {
        setAuthUser(data.userData || data.user);
        setToken(data.token);
        if (typeof window !== "undefined") localStorage.setItem("token", data.token);
        emitToast(data.message || "Success", "success");
      } else {
        emitToast(data.error || data.message || "Authentication failed", "error");
      }
    } catch (error) {
      emitToast(error.response?.data?.error || error.message, "error");
    }
  }, []);

  const logout = useCallback(() => {
    if (typeof window !== "undefined") localStorage.removeItem("token");
    setToken(null);
    setAuthUser(null);
    emitToast("Logged out successfully", "success");
  }, []);

  const updateProfile = useCallback(async (body) => {
    try {
      const activeToken =
        typeof window !== "undefined" ? localStorage.getItem("token") : token;
      const { data } = await axios.put(`${backendUrl}/api/auth/update-profile`, body, {
        headers: activeToken ? { token: activeToken } : {},
      });

      if (data.success) {
        setAuthUser(data.userData || data.user || null);
        emitToast("Profile updated successfully", "success");
        return true;
      } else {
        emitToast(data.error || data.message || "Failed to update profile", "error");
        return false;
      }
    } catch (error) {
      emitToast(error.response?.data?.error || error.message, "error");
      return false;
    }
  }, [token]);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const value = {
    axios,
    authUser,
    token,
    login,
    logout,
    updateProfile,
    checkAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

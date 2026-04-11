"use client";

import { createContext, useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { currentUser } from "../src/utils/auth";

const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
axios.defaults.baseURL = backendUrl;

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("token");
  });
  const [authUser, setAuthUser] = useState(null);

  // Check if user is authenticated
  const checkAuth = async () => {
    const user = await currentUser();
    if (user) {
      setAuthUser(user);
    }
  };

  //  Login / Signup
  const login = async (state, credentials) => {
    try {
      const { data } = await axios.post(`/api/auth/${state}`, credentials);

      if (data.success) {
        setAuthUser(data.userData);
        axios.defaults.headers.common["token"] = data.token;
        setToken(data.token);
        localStorage.setItem("token", data.token);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setAuthUser(null);
    axios.defaults.headers.common["token"] = null;
    toast.success("Logged out successfully");
  };

  // Update profile
  const updateProfile = async (body) => {
    try {
      const { data } = await axios.put("/api/auth/update-profile", body);

      if (data.success) {
        setAuthUser(data.userData || data.user || null);
        toast.success("Profile updated successfully");
        return true;
      } else {
        toast.error(data.message || "Failed to update profile");
        return false;
      }
    } catch (error) {
      toast.error(error.message);
      return false;
    }
  };

  // Run once on app load
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["token"] = token;
    }
    checkAuth();
  }, []);

  const value = {
    axios,
    authUser,
    login,
    logout,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

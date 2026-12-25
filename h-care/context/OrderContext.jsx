"use client";

import React, { createContext, useState, useCallback } from "react";
import axios from "axios";

const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const emitToast = (message, type = "success") => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("hc_toast", { detail: { message, type } }));
};

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(null);

  const createOrder = useCallback(async (cartItems, address, totalAmount) => {
    try {
      setLoading(true);
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

      if (!token) {
        emitToast("You must be signed in to place an order", "error");
        return false;
      }

      const response = await axios.post(
        `${backendUrl}/api/orders`,
        {
          items: cartItems,
          address,
          total_amount: totalAmount,
        },
        {
          headers: {
            token,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.success) {
        emitToast("Order placed successfully!", "success");
        return response.data.data;
      }
      emitToast(response.data.error || "Failed to create order", "error");
      return false;
    } catch (error) {
      emitToast(error.response?.data?.error || error.message, "error");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const getUserOrders = useCallback(async () => {
    try {
      setLoading(true);
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
      if (!token) return [];

      const response = await axios.get(`${backendUrl}/api/orders/my-orders`, {
        headers: { token },
      });

      if (response.data.success) {
        setOrders(response.data.data || []);
        return response.data.data || [];
      }
      return [];
    } catch {
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const getOrderById = useCallback(async (orderId) => {
    try {
      setLoading(true);
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
      if (!token) return null;

      const response = await axios.get(`${backendUrl}/api/orders/${orderId}`, {
        headers: { token },
      });

      if (response.data.success) {
        setCurrentOrder(response.data.data);
        return response.data.data;
      }
      return null;
    } catch {
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const cancelOrder = useCallback(
    async (orderId) => {
      try {
        setLoading(true);
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
        if (!token) {
          emitToast("You must be signed in", "error");
          return false;
        }

        const response = await axios.patch(
          `${backendUrl}/api/orders/${orderId}/cancel`,
          {},
          { headers: { token } }
        );

        if (response.data.success) {
          emitToast("Order cancelled successfully", "success");
          await getUserOrders();
          return true;
        }
        emitToast(response.data.error || "Failed to cancel order", "error");
        return false;
      } catch (error) {
        emitToast(error.response?.data?.error || error.message, "error");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [getUserOrders]
  );

  const value = {
    orders,
    loading,
    currentOrder,
    createOrder,
    getUserOrders,
    getOrderById,
    cancelOrder,
    setCurrentOrder,
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
};

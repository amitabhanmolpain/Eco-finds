"use client";

import { createContext, useState, useEffect, useCallback } from "react";
import axios from "axios";

const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const emitToast = (message, type = "success") => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("hc_toast", { detail: { message, type } }));
};

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);

  const getAllProducts = useCallback(async (filters = {}, silent = false) => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams(filters).toString();
      const url = queryParams
        ? `${backendUrl}/api/products?${queryParams}`
        : `${backendUrl}/api/products`;
      const { data } = await axios.get(url);

      if (data.success) {
        setProducts(data.data || []);
        return data;
      }
      if (!silent) emitToast(data.error || "Failed to fetch products", "error");
      return null;
    } catch (error) {
      if (!silent) {
        emitToast(error.response?.data?.error || "Failed to fetch products", "error");
      }
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const getProductById = useCallback(async (id) => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${backendUrl}/api/products/${id}`);

      if (data.success) {
        setCurrentProduct(data.data);
        return data.data;
      }
      return null;
    } catch {
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const searchProducts = useCallback(async (query) => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `${backendUrl}/api/products/search?q=${encodeURIComponent(query)}`
      );

      if (data.success) {
        setProducts(data.data || []);
        return data.data || [];
      }
      return [];
    } catch {
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const getUserProducts = useCallback(async () => {
    try {
      setLoading(true);
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
      if (!token) return [];

      const { data } = await axios.get(`${backendUrl}/api/products/user/my-products`, {
        headers: { token },
      });

      return data.success ? data.data || [] : [];
    } catch {
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const getProductsByCategory = useCallback(async (category) => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `${backendUrl}/api/products/category/${encodeURIComponent(category)}`
      );

      if (data.success) {
        setProducts(data.data || []);
        return data.data || [];
      }
      return [];
    } catch {
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const createProduct = useCallback(
    async (productData) => {
      try {
        setLoading(true);
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

        const { data } = await axios.post(`${backendUrl}/api/products`, productData, {
          headers: { token },
        });

        if (data.success) {
          emitToast(data.message || "Product created successfully", "success");
          await getAllProducts({}, true);
          return data.data;
        }
        emitToast(data.error || "Failed to create product", "error");
        return null;
      } catch (error) {
        emitToast(error.response?.data?.error || "Failed to create product", "error");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [getAllProducts]
  );

  const updateProduct = useCallback(
    async (id, productData) => {
      try {
        setLoading(true);
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

        const { data } = await axios.put(`${backendUrl}/api/products/${id}`, productData, {
          headers: { token },
        });

        if (data.success) {
          emitToast(data.message || "Product updated successfully", "success");
          setCurrentProduct((prev) => (prev?._id === id ? data.data : prev));
          await getAllProducts({}, true);
          return data.data;
        }
        emitToast(data.error || "Failed to update product", "error");
        return null;
      } catch (error) {
        emitToast(error.response?.data?.error || "Failed to update product", "error");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [getAllProducts]
  );

  const updateProductStatus = useCallback(
    async (id, status) => {
      try {
        setLoading(true);
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

        const { data } = await axios.patch(
          `${backendUrl}/api/products/${id}/status`,
          { status },
          { headers: { token } }
        );

        if (data.success) {
          emitToast(data.message || "Status updated successfully", "success");
          setCurrentProduct((prev) => (prev?._id === id ? data.data : prev));
          await getAllProducts({}, true);
          return data.data;
        }
        emitToast(data.error || "Failed to update status", "error");
        return null;
      } catch (error) {
        emitToast(error.response?.data?.error || "Failed to update status", "error");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [getAllProducts]
  );

  const deleteProduct = useCallback(async (id) => {
    try {
      setLoading(true);
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

      const { data } = await axios.delete(`${backendUrl}/api/products/${id}`, {
        headers: { token },
      });

      if (data.success) {
        emitToast(data.message || "Product deleted successfully", "success");
        setProducts((prev) => prev.filter((p) => p._id !== id));
        setCurrentProduct((prev) => (prev?._id === id ? null : prev));
        return true;
      }
      emitToast(data.error || "Failed to delete product", "error");
      return false;
    } catch (error) {
      emitToast(error.response?.data?.error || "Failed to delete product", "error");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getAllProducts({}, true);
  }, [getAllProducts]);

  const value = {
    products,
    loading,
    currentProduct,
    getAllProducts,
    getProductById,
    searchProducts,
    getProductsByCategory,
    getUserProducts,
    createProduct,
    updateProduct,
    updateProductStatus,
    deleteProduct,
    setCurrentProduct,
  };

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
};

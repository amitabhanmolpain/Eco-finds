"use client";

import React, { useState, useEffect } from 'react';
import { AuthProvider } from '../context/AuthContext.jsx';
import { ProductProvider } from '../context/ProductContext.jsx';
import { OrderProvider } from '../context/OrderContext.jsx';
import App from '../src/App.jsx';

export default function SpaShell() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#F7F5F0] text-[#0B1F18] flex items-center justify-center">
        <div className="text-sm font-bold tracking-wide text-[#0D6848]">
          Loading EcoFinds...
        </div>
      </div>
    );
  }

  return (
    <AuthProvider>
      <ProductProvider>
        <OrderProvider>
          <App />
        </OrderProvider>
      </ProductProvider>
    </AuthProvider>
  );
}

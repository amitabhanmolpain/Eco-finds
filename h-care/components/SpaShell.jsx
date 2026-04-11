"use client";

import React from 'react';
import dynamic from 'next/dynamic';
import { AuthProvider } from '../context/AuthContext.jsx';
import { ProductProvider } from '../context/ProductContext.jsx';
import { OrderProvider } from '../context/OrderContext.jsx';

const App = dynamic(() => import('../src/App.jsx'), { ssr: false });

export default function SpaShell() {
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

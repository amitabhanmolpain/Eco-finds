"use client";
import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig, AnimatePresence } from 'framer-motion';

import Landing from './components/Landing';
import Cart from './screens/Cart';
import Profile from './screens/Profile';
import Login from './screens/Login';
import Signup from './screens/Signup';
import RequireAuth from './components/RequireAuth';
import Toast from './components/Toast';
import Product from './screens/Product';
import MyListings from './screens/MyListings';
import AddListing from './screens/AddListing';
import EditListing from './screens/EditListing';
import Purchases from './screens/Purchases';
import Category from './screens/Category';
import { PageTransition } from './components/MotionPrimitives';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
        <Route path="/signup" element={<PageTransition><Signup /></PageTransition>} />
        <Route
          path="/home"
          element={<RequireAuth><PageTransition><Landing /></PageTransition></RequireAuth>}
        />
        <Route
          path="/"
          element={<RequireAuth><PageTransition><Landing /></PageTransition></RequireAuth>}
        />
        <Route
          path="/product/:id"
          element={<RequireAuth><PageTransition><Product /></PageTransition></RequireAuth>}
        />
        <Route
          path="/category/:name"
          element={<RequireAuth><PageTransition><Category /></PageTransition></RequireAuth>}
        />
        <Route
          path="/my-listings"
          element={<RequireAuth><PageTransition><MyListings /></PageTransition></RequireAuth>}
        />
        <Route
          path="/add-listing"
          element={<RequireAuth><PageTransition><AddListing /></PageTransition></RequireAuth>}
        />
        <Route
          path="/edit-listing/:id"
          element={<RequireAuth><PageTransition><EditListing /></PageTransition></RequireAuth>}
        />
        <Route
          path="/purchases"
          element={<RequireAuth><PageTransition><Purchases /></PageTransition></RequireAuth>}
        />
        <Route
          path="/cart"
          element={<RequireAuth><PageTransition><Cart /></PageTransition></RequireAuth>}
        />
        <Route
          path="/profile"
          element={<RequireAuth><PageTransition><Profile /></PageTransition></RequireAuth>}
        />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      const detail = e.detail;
      if (typeof detail === 'string') {
        setToast({ message: detail, type: 'success' });
      } else {
        setToast(detail);
      }
    };
    window.addEventListener('hc_toast', handler);
    return () => window.removeEventListener('hc_toast', handler);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ScrollToTop />
        <div className="bg-[#F7F5F0] min-h-screen text-[#0B1F18]">
          <AnimatedRoutes />
          {toast && (
            <Toast
              message={toast.message}
              type={toast.type}
              onClose={() => setToast(null)}
            />
          )}
        </div>
      </Router>
    </MotionConfig>
  );
};

export default App;

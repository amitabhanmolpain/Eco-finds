import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';
import { isAuthenticated } from '../utils/auth.js';

const RequireAuth = ({ children }) => {
  const [isAuth, setIsAuth] = useState(null);

  useEffect(() => {
    setIsAuth(isAuthenticated());
  }, []);

  if (isAuth === null) {
    return (
      <div className="min-h-screen hero-mesh flex flex-col items-center justify-center gap-4">
        <motion.div
          animate={{ scale: [1, 1.08, 1], rotate: [0, 6, -6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0D6848] to-[#1CA26F] flex items-center justify-center shadow-lg shadow-emerald-900/20"
        >
          <Leaf size={26} className="text-white" />
        </motion.div>
        <div className="text-sm font-semibold text-[#52635B] tracking-wide">
          Preparing EcoFinds…
        </div>
      </div>
    );
  }

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default RequireAuth;

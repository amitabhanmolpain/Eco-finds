import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Mail,
  Lock,
  Leaf,
  ShieldCheck,
  Sparkles,
  Loader2,
} from 'lucide-react';
import { login } from '../utils/auth.js';
import { BrandLogo, EASE_EDITORIAL } from '../components/MotionPrimitives';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await login({ email, password });

    if (result.success) {
      navigate('/home');
    } else {
      setError(result.error || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] grid lg:grid-cols-12">
      {/* Left Editorial Panel */}
      <div className="hidden lg:flex lg:col-span-6 relative forest-mesh text-white p-12 flex-col justify-between overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald-400/20 blur-[100px] animate-blob" />
        <div className="pointer-events-none absolute bottom-[-100px] left-[-60px] w-80 h-80 rounded-full bg-[#D96B4C]/20 blur-[90px] animate-blob" style={{ animationDelay: '3s' }} />

        <div className="relative z-10">
          <BrandLogo dark size="lg" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
          className="relative z-10 max-w-lg my-auto"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#7CD8B1] text-xs font-bold mb-6 backdrop-blur-md">
            <Sparkles size={13} />
            Circular Campus Marketplace
          </div>
          <h2 className="text-5xl font-extrabold leading-[1.05] tracking-tight mb-5">
            Sustainable finds,{' '}
            <span className="font-editorial italic font-normal text-[#7CD8B1]">
              smartly priced.
            </span>
          </h2>
          <p className="text-base text-white/75 leading-relaxed mb-10">
            Buy and sell verified second-hand furniture, electronics, books, and clothing right within your campus community.
          </p>

          {/* Glass stat cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-dark rounded-2xl p-5">
              <div className="text-3xl font-extrabold text-white tabular-nums mb-1">4,820+</div>
              <div className="text-xs text-[#B0EAD0] font-medium">Pre-loved items rehomed</div>
            </div>
            <div className="glass-dark rounded-2xl p-5">
              <div className="text-3xl font-extrabold text-white tabular-nums mb-1">64%</div>
              <div className="text-xs text-[#B0EAD0] font-medium">Average savings vs retail</div>
            </div>
          </div>
        </motion.div>

        <div className="relative z-10 flex items-center gap-3 text-xs text-white/60">
          <ShieldCheck size={16} className="text-[#42BE8C]" />
          <span>Encrypted authentication • Zero spam • Community verified</span>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden mb-8 flex items-center justify-between">
            <BrandLogo size="lg" />
            <Link to="/home" className="text-xs font-bold text-[#0D6848] hover:text-[#0B1F18] no-underline">
              Explore Home →
            </Link>
          </div>

          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#0D6848]">
                <Leaf size={13} />
                Welcome Back
              </div>
              <Link to="/home" className="hidden lg:inline text-xs font-bold text-[#64756D] hover:text-[#0D6848] no-underline transition-colors">
                Browse Home →
              </Link>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F18] mb-2">
              Sign in to{' '}
              <span className="font-editorial italic font-normal text-[#0D6848]">EcoFinds</span>
            </h1>
            <p className="text-sm text-[#5A6B63]">
              Enter your details to continue exploring sustainable campus essentials.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-[26px] border border-[#E6E0D5] p-7 sm:p-8 shadow-elevated space-y-5"
          >
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-sm font-medium"
              >
                {error}
              </motion.div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.1em] text-[#3E5048] mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C9992]" />
                <input
                  type="email"
                  placeholder="you@campus.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="eco-input pl-11"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.1em] text-[#3E5048] mb-2">
                Password
              </label>
              <div className="relative">
                <Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C9992]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="eco-input pl-11 pr-11"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8C9992] hover:text-[#0B1F18] transition-colors"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-shimmer w-full py-3.5 rounded-full bg-[#0B1F18] hover:bg-[#0D6848] text-white font-bold text-sm tracking-wide shadow-lg transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Signing in…
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={17} />
                </>
              )}
            </button>

            <div className="pt-4 border-t border-[#F0ECE3] text-center text-sm text-[#5A6B63]">
              New to EcoFinds?{' '}
              <Link
                to="/signup"
                className="text-[#0D6848] hover:text-[#0B1F18] font-bold transition-colors no-underline"
              >
                Create an account
              </Link>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;

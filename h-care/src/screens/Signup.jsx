import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Sprout,
  CheckCircle2,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import { signup } from '../utils/auth.js';
import { BrandLogo, EASE_EDITORIAL } from '../components/MotionPrimitives';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const strength = useMemo(() => {
    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 10) score += 1;
    if (/[A-Z]/.test(password) && /[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    return score;
  }, [password]);

  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength] || '';
  const strengthColor = ['bg-[#E4DFD5]', 'bg-rose-400', 'bg-amber-400', 'bg-teal-500', 'bg-emerald-600'][strength];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    const result = await signup({
      email,
      display_name: displayName,
      password,
      confirm_password: confirmPassword,
    });

    if (result.success) {
      navigate('/home');
    } else {
      setError(result.error || 'Signup failed');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] grid lg:grid-cols-12">
      {/* Left Editorial Panel */}
      <div className="hidden lg:flex lg:col-span-6 relative forest-mesh text-white p-12 flex-col justify-between overflow-hidden">
        <div className="pointer-events-none absolute top-[-100px] left-[-60px] w-96 h-96 rounded-full bg-emerald-400/20 blur-[100px] animate-blob" />
        <div className="pointer-events-none absolute bottom-[-80px] right-[-60px] w-80 h-80 rounded-full bg-[#D96B4C]/18 blur-[95px] animate-blob" style={{ animationDelay: '3s' }} />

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
            <Sprout size={14} />
            Free For Every Student
          </div>
          <h2 className="text-5xl font-extrabold leading-[1.05] tracking-tight mb-5">
            Start your{' '}
            <span className="font-editorial italic font-normal text-[#7CD8B1]">
              sustainable
            </span>{' '}
            journey.
          </h2>
          <p className="text-base text-white/75 leading-relaxed mb-8">
            Create your account in seconds to unlock campus listings, wishlists, order tracking, and Eco Impact rewards.
          </p>

          <ul className="space-y-3.5 text-sm text-white/88">
            {[
              'List unlimited items with zero platform fees',
              'Save favorites and track campus pickup orders',
              'Earn Eco Points and badges with every swap',
            ].map((perk) => (
              <li key={perk} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-400/20 flex items-center justify-center shrink-0">
                  <CheckCircle2 size={14} className="text-[#7CD8B1]" />
                </div>
                {perk}
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="relative z-10 flex items-center gap-3 text-xs text-white/60">
          <ShieldCheck size={16} className="text-[#42BE8C]" />
          <span>Trusted by 2,400+ students across campus</span>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden mb-6 flex items-center justify-between">
            <BrandLogo size="lg" />
            <Link to="/home" className="text-xs font-bold text-[#0D6848] hover:text-[#0B1F18] no-underline">
              Explore Home →
            </Link>
          </div>

          <div className="mb-7">
            <div className="flex items-center justify-between mb-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#0D6848]">
                <Sprout size={14} />
                Join The Community
              </div>
              <Link to="/home" className="hidden lg:inline text-xs font-bold text-[#64756D] hover:text-[#0D6848] no-underline transition-colors">
                Browse Home →
              </Link>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F18] mb-2">
              Create your{' '}
              <span className="font-editorial italic font-normal text-[#0D6848]">account</span>
            </h1>
            <p className="text-sm text-[#5A6B63]">
              It takes less than a minute to start buying and selling smarter.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-[26px] border border-[#E6E0D5] p-7 sm:p-8 shadow-elevated space-y-4"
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
              <label className="block text-xs font-bold uppercase tracking-[0.1em] text-[#3E5048] mb-1.5">
                Display Name
              </label>
              <div className="relative">
                <User size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C9992]" />
                <input
                  type="text"
                  placeholder="Ananya Sharma"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="eco-input pl-11"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.1em] text-[#3E5048] mb-1.5">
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
              <label className="block text-xs font-bold uppercase tracking-[0.1em] text-[#3E5048] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C9992]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a strong password"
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
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8C9992] hover:text-[#0B1F18]"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 grid grid-cols-4 gap-1">
                    {[1, 2, 3, 4].map((lvl) => (
                      <div
                        key={lvl}
                        className={`h-1 rounded-full transition-colors ${
                          lvl <= strength ? strengthColor : 'bg-[#EAE5DC]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#5A6B63] w-12 text-right">
                    {strengthLabel}
                  </span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.1em] text-[#3E5048] mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C9992]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="eco-input pl-11"
                  required
                  disabled={loading}
                />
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
                  Creating account…
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight size={17} />
                </>
              )}
            </button>

            <div className="pt-4 border-t border-[#F0ECE3] text-center text-sm text-[#5A6B63]">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-[#0D6848] hover:text-[#0B1F18] font-bold transition-colors no-underline"
              >
                Sign in here
              </Link>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;

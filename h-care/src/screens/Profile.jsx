import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  ArrowRight,
  Edit3,
  Settings,
  Tag,
  Package,
  LogOut,
  Leaf,
  Check,
  X,
  Plus,
  Heart,
  ShieldCheck,
  Bell,
  Sparkles,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FadeIn, EASE_EDITORIAL } from '../components/MotionPrimitives';
import { currentUser, logout } from '../utils/auth';
import { AuthContext } from '../../context/AuthContext';
import { ProductContext } from '../../context/ProductContext';
import { OrderContext } from '../../context/OrderContext';
import { loadWishlist } from '../utils/wishlist';

const PREFS_KEY = 'hc_user_prefs';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [editingName, setEditingName] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [savingName, setSavingName] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [listingCount, setListingCount] = useState(0);
  const [savedCount, setSavedCount] = useState(() => loadWishlist().length);

  const [prefs, setPrefs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(PREFS_KEY) || '') || {
        dropAlerts: true,
        campusPickupOnly: false,
        ecoReports: true,
      };
    } catch {
      return {
        dropAlerts: true,
        campusPickupOnly: false,
        ecoReports: true,
      };
    }
  });

  const navigate = useNavigate();
  const { updateProfile } = useContext(AuthContext);
  const { getUserProducts } = useContext(ProductContext);
  const { orders, getUserOrders } = useContext(OrderContext);

  useEffect(() => {
    const fetchAll = async () => {
      const userData = await currentUser();
      if (userData) {
        setUser(userData);
        setDisplayName(userData.display_name || userData.username || '');
      }
      const myProducts = await getUserProducts();
      if (Array.isArray(myProducts)) setListingCount(myProducts.length);
      await getUserOrders();
    };
    fetchAll();
    const syncWish = () => setSavedCount(loadWishlist().length);
    window.addEventListener('hc_wishlist_updated', syncWish);
    return () => window.removeEventListener('hc_wishlist_updated', syncWish);
  }, []);

  const handleSaveName = async () => {
    const trimmed = displayName.trim();
    if (!trimmed) {
      window.dispatchEvent(
        new CustomEvent('hc_toast', { detail: { message: 'Display name cannot be empty', type: 'error' } })
      );
      return;
    }

    setSavingName(true);
    const ok = await updateProfile({ display_name: trimmed });
    if (ok) {
      const updated = await currentUser();
      if (updated) setUser(updated);
      setEditingName(false);
    }
    setSavingName(false);
  };

  const togglePref = (key) => {
    const next = { ...prefs, [key]: !prefs[key] };
    setPrefs(next);
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(next));
      window.dispatchEvent(
        new CustomEvent('hc_toast', { detail: { message: 'Preference saved', type: 'success' } })
      );
    } catch {}
  };

  const handleLogout = () => {
    logout();
    window.dispatchEvent(
      new CustomEvent('hc_toast', { detail: { message: 'Signed out successfully', type: 'success' } })
    );
    navigate('/login');
  };

  const name = user?.display_name || user?.username || 'Member';
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const orderCount = orders?.length || 0;
  const ecoPoints = orderCount * 150 + listingCount * 100 + 240;
  const tierName = ecoPoints >= 1000 ? 'Forest Guardian' : ecoPoints >= 500 ? 'Green Sprout' : 'Eco Seedling';
  const tierPct = Math.min(100, Math.round((ecoPoints % 1000) / 10));

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Hero Profile Card */}
        <FadeIn>
          <section className="relative rounded-[30px] overflow-hidden bg-white border border-[#E6E0D5] shadow-elevated mb-8">
            {/* Dark Forest Cover */}
            <div className="h-36 sm:h-44 forest-mesh relative">
              <div className="absolute top-4 right-5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 border border-white/15 text-[#B0EAD0] text-xs font-bold backdrop-blur-md">
                <ShieldCheck size={13} />
                Verified Campus Member
              </div>
            </div>

            <div className="px-6 sm:px-10 pb-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 -mt-12 sm:-mt-14 mb-6">
                <div className="flex flex-col sm:flex-row sm:items-end gap-5">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-[24px] bg-gradient-to-br from-[#0D6848] to-[#1CA26F] ring-4 ring-white shadow-xl flex items-center justify-center text-white text-3xl sm:text-4xl font-extrabold shrink-0">
                    {initials || <User size={40} />}
                  </div>

                  <div className="pb-1">
                    {editingName ? (
                      <div className="flex items-center gap-2 flex-wrap">
                        <input
                          type="text"
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          className="eco-input py-2 max-w-[240px]"
                          maxLength={50}
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={handleSaveName}
                          disabled={savingName}
                          className="px-4 py-2 rounded-full bg-[#0B1F18] hover:bg-[#0D6848] text-white text-xs font-bold flex items-center gap-1.5 transition-colors disabled:opacity-50"
                        >
                          <Check size={14} />
                          {savingName ? 'Saving…' : 'Save'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingName(false);
                            setDisplayName(name);
                          }}
                          className="p-2 rounded-full bg-[#EFECE5] hover:bg-[#E4DFD5] text-[#0B1F18]"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F18] tracking-tight">
                        {name}
                      </h1>
                    )}
                    <p className="text-sm text-[#0D6848] font-medium mt-0.5">
                      {user?.email || 'Loading account…'}
                    </p>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap items-center gap-2.5">
                  {!editingName && (
                    <button
                      type="button"
                      onClick={() => setEditingName(true)}
                      className="px-4 py-2.5 rounded-full bg-[#0B1F18] hover:bg-[#0D6848] text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
                    >
                      <Edit3 size={14} />
                      Edit Name
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowSettings(true)}
                    className="px-4 py-2.5 rounded-full bg-[#F7F5F0] hover:bg-[#EFECE5] text-[#0B1F18] border border-[#DDD6C8] text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <Settings size={14} />
                    Preferences
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="px-4 py-2.5 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <LogOut size={14} />
                    Sign Out
                  </button>
                </div>
              </div>

              {/* Eco Tier Progress Strip */}
              <div className="p-5 rounded-2xl bg-[#F7F5F0] border border-[#EAE5DC] flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="flex items-center gap-3.5 shrink-0">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0D6848] to-[#1CA26F] text-white flex items-center justify-center shadow-sm">
                    <Leaf size={20} />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0D6848]">
                      Current Tier
                    </div>
                    <div className="text-base font-extrabold text-[#0B1F18]">{tierName}</div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#5A6B63] mb-1.5 tabular-nums">
                    <span>{ecoPoints} Eco Points</span>
                    <span>{1000 - (ecoPoints % 1000)} pts to next tier</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#E4DFD5] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${tierPct}%` }}
                      transition={{ duration: 1, ease: EASE_EDITORIAL }}
                      className="h-full rounded-full bg-gradient-to-r from-[#0D6848] via-[#1CA26F] to-[#42BE8C]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </FadeIn>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Active Listings', value: listingCount, icon: Tag, accent: 'bg-emerald-50 text-[#0D6848]' },
            { label: 'Orders Placed', value: orderCount, icon: Package, accent: 'bg-[#EFECE5] text-[#0B1F18]' },
            { label: 'Saved Items', value: savedCount, icon: Heart, accent: 'bg-orange-50 text-[#C25537]' },
            { label: 'Eco Points', value: ecoPoints, icon: Sparkles, accent: 'bg-teal-50 text-teal-800' },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <FadeIn key={stat.label} delay={i * 0.06}>
                <div className="eco-card p-5 flex items-center gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${stat.accent}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-[#0B1F18] tabular-nums leading-tight">
                      {stat.value}
                    </div>
                    <div className="text-xs font-medium text-[#64756D]">{stat.label}</div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Quick Actions Bento */}
        <FadeIn delay={0.12}>
          <h2 className="text-2xl font-extrabold text-[#0B1F18] mb-5">
            Account{' '}
            <span className="font-editorial italic font-normal text-[#0D6848]">hub</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              to="/my-listings"
              className="group eco-card p-7 no-underline flex flex-col hover:-translate-y-1 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#0B1F18] text-white flex items-center justify-center mb-5 group-hover:bg-[#0D6848] transition-colors">
                <Tag size={22} />
              </div>
              <div className="text-lg font-extrabold text-[#0B1F18] mb-1">My Listings</div>
              <p className="text-sm text-[#5A6B63] mb-5 flex-1">
                Edit details, mark items sold, or monitor everything you&apos;ve posted.
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0D6848] group-hover:gap-2.5 transition-all">
                Manage listings <ArrowRight size={15} />
              </span>
            </Link>

            <Link
              to="/purchases"
              className="group eco-card p-7 no-underline flex flex-col hover:-translate-y-1 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#EEFBF5] text-[#0D6848] border border-emerald-200 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                <Package size={22} />
              </div>
              <div className="text-lg font-extrabold text-[#0B1F18] mb-1">Order History</div>
              <p className="text-sm text-[#5A6B63] mb-5 flex-1">
                Track delivery statuses, pickup addresses, and past sustainable finds.
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0D6848] group-hover:gap-2.5 transition-all">
                View orders <ArrowRight size={15} />
              </span>
            </Link>

            <Link
              to="/add-listing"
              className="group relative overflow-hidden rounded-[20px] forest-mesh text-white p-7 no-underline flex flex-col shadow-elevated hover:-translate-y-1 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/12 border border-white/20 text-[#7CD8B1] flex items-center justify-center mb-5 group-hover:rotate-90 transition-transform duration-300">
                <Plus size={22} />
              </div>
              <div className="text-lg font-extrabold mb-1">List a New Item</div>
              <p className="text-sm text-white/75 mb-5 flex-1">
                Got dorm gear or textbooks gathering dust? Turn them into cash with zero fees.
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7CD8B1] group-hover:gap-2.5 transition-all">
                Create listing <ArrowRight size={15} />
              </span>
            </Link>
          </div>
        </FadeIn>
      </main>

      {/* Preferences Modal */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSettings(false)}
            className="fixed inset-0 z-50 bg-[#071A14]/55 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white rounded-[26px] border border-[#E6E0D5] shadow-elevated p-6 sm:p-7"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EEFBF5] text-[#0D6848] flex items-center justify-center">
                    <Bell size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0B1F18]">Preferences</h3>
                    <p className="text-xs text-[#64756D]">Customize your EcoFinds experience</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSettings(false)}
                  className="w-8 h-8 rounded-full hover:bg-[#F2EFE8] flex items-center justify-center text-[#5A6B63]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-4">
                {[
                  { key: 'dropAlerts', title: 'Weekly Drop Alerts', desc: 'Get notified about new move-out bundles' },
                  { key: 'campusPickupOnly', title: 'Campus Pickup Preference', desc: 'Highlight on-campus sellers first' },
                  { key: 'ecoReports', title: 'Monthly Eco Impact Summary', desc: 'Track CO₂ and money saved each month' },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-[#F7F5F0] border border-[#EAE5DC]">
                    <div>
                      <div className="text-sm font-bold text-[#0B1F18]">{item.title}</div>
                      <div className="text-xs text-[#64756D]">{item.desc}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => togglePref(item.key)}
                      className={`w-11 h-6 rounded-full transition-colors p-0.5 shrink-0 ${
                        prefs[item.key] ? 'bg-[#108259]' : 'bg-[#CFC8BA]'
                      }`}
                    >
                      <motion.div
                        animate={{ x: prefs[item.key] ? 20 : 0 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                        className="w-5 h-5 rounded-full bg-white shadow-sm"
                      />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className="w-full mt-6 py-3 rounded-full bg-[#0B1F18] hover:bg-[#0D6848] text-white text-sm font-bold transition-colors"
              >
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default Profile;

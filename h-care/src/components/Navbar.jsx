import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  Plus,
  Heart,
  Package,
  Compass,
  Tag,
  ArrowRight,
  ShoppingCart,
} from 'lucide-react';
import products from '../constants/products';
import { BrandLogo, ScrollProgressBar } from './MotionPrimitives';
import { loadWishlist } from '../utils/wishlist';
import { isAuthenticated } from '../utils/auth';

const LISTINGS_KEY = 'hc_listings';

function loadListings() {
  try {
    return JSON.parse(localStorage.getItem(LISTINGS_KEY) || '[]');
  } catch {
    return [];
  }
}

const navLinks = [
  { to: '/home', label: 'Explore', icon: Compass },
  { to: '/add-listing', label: 'Sell Item', icon: Plus },
  { to: '/my-listings', label: 'My Listings', icon: Tag },
  { to: '/purchases', label: 'Orders', icon: Package },
];

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef(null);

  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpenMobile, setSearchOpenMobile] = useState(false);

  const [cartCount, setCartCount] = useState(() => {
    try {
      const raw = localStorage.getItem('hc_cart');
      return raw ? JSON.parse(raw).length : 0;
    } catch {
      return 0;
    }
  });
  const [wishlistCount, setWishlistCount] = useState(() => loadWishlist().length);
  const [signedIn, setSignedIn] = useState(() => isAuthenticated());

  useEffect(() => {
    setSignedIn(isAuthenticated());
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const syncCart = () => {
      try {
        const raw = localStorage.getItem('hc_cart');
        setCartCount(raw ? JSON.parse(raw).length : 0);
      } catch {
        setCartCount(0);
      }
    };
    const syncWish = () => setWishlistCount(loadWishlist().length);

    window.addEventListener('hc_cart_updated', syncCart);
    window.addEventListener('hc_wishlist_updated', syncWish);
    return () => {
      window.removeEventListener('hc_cart_updated', syncCart);
      window.removeEventListener('hc_wishlist_updated', syncWish);
    };
  }, []);

  // Close search dropdown on outside click or Escape
  useEffect(() => {
    const handleClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowResults(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setShowResults(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    setShowResults(false);
    setMobileMenuOpen(false);
    setSearchOpenMobile(false);
  }, [location.pathname]);

  // Live instant search
  useEffect(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      setSearchResults([]);
      return;
    }
    const allProducts = [...products, ...loadListings()];
    const results = allProducts.filter((p) => {
      const title = (p.product_title || p.title || '').toLowerCase();
      const desc = (p.description || '').toLowerCase();
      const cat = (p.category || '').toLowerCase();
      return title.includes(q) || desc.includes(q) || cat.includes(q);
    });
    setSearchResults(results);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setShowResults(true);
    if (searchResults.length === 1) {
      const p = searchResults[0];
      navigate(`/product/${p._id || p.id}`);
      setShowResults(false);
    }
  };

  const isActive = (path) => {
    if (path === '/home') return location.pathname === '/' || location.pathname === '/home';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'glass-nav-scrolled shadow-[0_10px_30px_-14px_rgba(11,31,24,0.12)] border-b border-[#E4DFD5]'
          : 'glass-nav border-b border-[#E4DFD5]/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between gap-4 transition-all duration-300 ${scrolled ? 'h-16' : 'h-[72px]'}`}>
          {/* Brand Logo */}
          <Link to="/home" className="no-underline shrink-0">
            <BrandLogo />
          </Link>

          {/* Desktop Navigation Pills */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#EFECE5]/80 p-1 rounded-full border border-[#E4DFD5]/80">
            {navLinks.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative px-4 py-1.5 rounded-full text-[13px] font-semibold transition-colors no-underline ${
                    active ? 'text-white' : 'text-[#394B43] hover:text-[#0B1F18]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 bg-[#0B1F18] rounded-full shadow-sm"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Search Bar (Desktop) */}
          <div ref={searchRef} className="hidden md:block flex-1 max-w-sm lg:max-w-xs xl:max-w-sm relative">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center bg-white border border-[#DED8CC] rounded-full px-3.5 py-2 focus-within:border-[#108259] focus-within:ring-4 focus-within:ring-emerald-600/10 transition-all shadow-sm"
            >
              <Search size={16} className="text-[#78877F] shrink-0 mr-2.5" />
              <input
                value={searchQuery}
                onFocus={() => setShowResults(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowResults(true);
                }}
                placeholder="Search furniture, books, gear..."
                className="flex-1 bg-transparent text-sm text-[#0B1F18] placeholder-[#8E9B94] focus:outline-none min-w-0"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchResults([]);
                  }}
                  className="text-[#8E9B94] hover:text-[#0B1F18] p-0.5 transition-colors"
                >
                  <X size={14} />
                </button>
              )}
            </form>

            {/* Instant Search Dropdown */}
            <AnimatePresence>
              {showResults && searchQuery.trim().length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 right-0 sm:min-w-[340px] sm:right-auto md:right-0 top-[calc(100%+10px)] bg-white rounded-2xl border border-[#E4DFD5] shadow-elevated overflow-hidden z-50"
                >
                  <div className="px-4 py-2.5 bg-[#F7F5F0] border-b border-[#EAE5DC] flex items-center justify-between text-xs font-semibold text-[#5C6D65]">
                    <span>{searchResults.length} match{searchResults.length === 1 ? '' : 'es'}</span>
                    <span className="text-[10px] uppercase tracking-wider text-[#8C9992]">ESC to close</span>
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-[#F3EFE8]">
                    {searchResults.length === 0 ? (
                      <div className="p-6 text-center">
                        <Package size={28} className="mx-auto text-[#BFC7BE] mb-2" />
                        <p className="text-sm font-semibold text-[#0B1F18]">No items found</p>
                        <p className="text-xs text-[#6B7A72] mt-0.5">Try searching "desk", "shirt", or "books"</p>
                      </div>
                    ) : (
                      searchResults.slice(0, 7).map((product) => (
                        <Link
                          key={product._id || product.id}
                          to={`/product/${product._id || product.id}`}
                          onClick={() => setShowResults(false)}
                          className="flex items-center gap-3.5 p-3 hover:bg-[#F7F5F0] transition-colors no-underline group"
                        >
                          <div className="w-12 h-12 rounded-xl bg-[#EFECE5] overflow-hidden shrink-0">
                            {product.image ? (
                              <img
                                src={product.image}
                                alt={product.product_title || product.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <Package size={18} className="text-[#8C9992]" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-bold text-[#0B1F18] truncate group-hover:text-[#0D6848] transition-colors">
                              {product.product_title || product.title}
                            </div>
                            <div className="text-xs text-[#6B7A72] capitalize flex items-center gap-2 mt-0.5">
                              <span className="font-bold text-[#0D6848] tabular-nums">₹{product.price}</span>
                              <span className="w-1 h-1 rounded-full bg-[#C6BEB0]" />
                              <span>{String(product.category || '').replace(/_/g, ' ')}</span>
                            </div>
                          </div>
                          <ArrowRight size={14} className="text-[#9AA49E] group-hover:text-[#0D6848] group-hover:translate-x-0.5 transition-all shrink-0" />
                        </Link>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Mobile search toggle */}
            <button
              type="button"
              onClick={() => setSearchOpenMobile((v) => !v)}
              aria-label="Toggle search"
              className="md:hidden w-10 h-10 rounded-full bg-white border border-[#E4DFD5] flex items-center justify-center text-[#0B1F18] hover:border-[#108259] transition-colors"
            >
              {searchOpenMobile ? <X size={18} /> : <Search size={18} />}
            </button>

            {/* Wishlist Shortcut */}
            <Link
              to="/home#saved"
              aria-label="Saved items"
              onClick={(e) => {
                if (location.pathname === '/' || location.pathname === '/home') {
                  e.preventDefault();
                  window.dispatchEvent(new CustomEvent('hc_filter_saved'));
                  const el = document.getElementById('marketplace-catalog');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="hidden sm:flex relative w-10 h-10 rounded-full bg-white border border-[#E4DFD5] items-center justify-center text-[#2B3D35] hover:text-[#D96B4C] hover:border-[#D96B4C]/40 transition-all no-underline shadow-sm"
            >
              <Heart size={18} />
              <AnimatePresence>
                {wishlistCount > 0 && (
                  <motion.span
                    key={wishlistCount}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                    className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D96B4C] text-white text-[10px] font-bold flex items-center justify-center shadow"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              aria-label="Shopping bag"
              className="relative flex items-center gap-2 h-10 px-3 sm:px-3.5 rounded-full bg-[#0B1F18] text-white hover:bg-[#0D6848] transition-all no-underline shadow-sm"
            >
              <ShoppingBag size={17} />
              <span className="hidden sm:inline text-xs font-bold tracking-wide">Bag</span>
              <AnimatePresence mode="popLayout">
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                    className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#42BE8C] text-[#071A14] text-[11px] font-extrabold flex items-center justify-center tabular-nums"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* Profile or Sign In */}
            {signedIn ? (
              <Link
                to="/profile"
                aria-label="My profile"
                className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0D6848] to-[#1CA26F] text-white flex items-center justify-center shadow-sm hover:shadow-md hover:scale-105 transition-all no-underline"
              >
                <User size={18} />
              </Link>
            ) : (
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-white border border-[#DDD6C8] text-[#0B1F18] hover:border-[#108259] hover:text-[#0D6848] text-xs font-bold transition-all no-underline shadow-sm"
              >
                <User size={15} />
                Sign In
              </Link>
            )}

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Open menu"
              className="lg:hidden w-10 h-10 rounded-full bg-white border border-[#E4DFD5] flex items-center justify-center text-[#0B1F18] hover:border-[#108259] transition-colors"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Progress Indicator */}
      <ScrollProgressBar />

      {/* Mobile Expandable Search */}
      <AnimatePresence>
        {searchOpenMobile && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-[#E4DFD5] bg-white px-4 py-3"
          >
            <form onSubmit={handleSearchSubmit} className="flex items-center bg-[#F7F5F0] border border-[#DDD6C8] rounded-xl px-3 py-2">
              <Search size={16} className="text-[#78877F] mr-2" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="flex-1 bg-transparent text-sm outline-none text-[#0B1F18]"
                autoFocus
              />
            </form>
            {searchQuery.trim() && (
              <div className="mt-2 max-h-60 overflow-y-auto divide-y divide-[#F0ECE3]">
                {searchResults.slice(0, 6).map((p) => (
                  <Link
                    key={p._id || p.id}
                    to={`/product/${p._id || p.id}`}
                    className="flex items-center gap-3 py-2.5 no-underline text-[#0B1F18]"
                  >
                    <img
                      src={p.image}
                      alt={p.product_title || p.title}
                      className="w-10 h-10 rounded-lg object-cover bg-[#EFECE5]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold truncate">{p.product_title || p.title}</div>
                      <div className="text-xs font-bold text-[#0D6848]">₹{p.price}</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#E4DFD5] bg-[#F7F5F0]"
          >
            <div className="px-4 py-4 space-y-1.5">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold no-underline transition-colors ${
                      active
                        ? 'bg-[#0B1F18] text-white'
                        : 'text-[#2B3D35] hover:bg-white'
                    }`}
                  >
                    <Icon size={18} />
                    {link.label}
                  </Link>
                );
              })}
              <Link
                to="/cart"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-[#2B3D35] hover:bg-white no-underline"
              >
                <ShoppingCart size={18} />
                Shopping Bag ({cartCount})
              </Link>
              <Link
                to={signedIn ? '/profile' : '/login'}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-[#0D6848] hover:bg-white no-underline"
              >
                <User size={18} />
                {signedIn ? 'My Profile' : 'Sign In / Join'}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

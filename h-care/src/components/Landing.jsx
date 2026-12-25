import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Leaf,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Flame,
  Star,
  Heart,
  SlidersHorizontal,
  ShieldCheck,
  Repeat,
  Upload,
  CheckCircle2,
  Users,
  TrendingUp,
  Award,
  Quote,
} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import BannerCarousel from './BannerCarousel';
import ProductCard from './ProductCard';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  AnimatedCounter,
  EASE_EDITORIAL,
} from './MotionPrimitives';
import productsData from '../constants/products';
import { CATEGORY_IMAGES } from '../utils/categoryImages';
import { loadWishlist, getProductKey } from '../utils/wishlist';

const CART_KEY = 'hc_cart';
const LISTINGS_KEY = 'hc_listings';

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    return [];
  }
}

function loadListings() {
  try {
    return JSON.parse(localStorage.getItem(LISTINGS_KEY) || '[]');
  } catch {
    return [];
  }
}

const marqueeItems = [
  'Zero listing fees for students',
  'Free campus pickup & verification',
  'Save up to 70% vs retail prices',
  'Earn Eco Points on every order',
  '12,480+ kg CO₂ diverted by our community',
  'Curated dorm & study essentials',
];

const testimonials = [
  {
    quote: 'Furnished my entire hostel room for under ₹3,800 — desk, chair, kettle, and books. Everything looked almost brand new.',
    name: 'Ananya Sharma',
    role: 'CS Junior • NMIT',
    initials: 'AS',
    color: 'from-emerald-600 to-teal-700',
  },
  {
    quote: 'Sold my textbooks and winter jacket in 48 hours right before graduation. Zero hassle and no commission fees.',
    name: 'Rohan Mehta',
    role: 'ECE Senior • Graduating',
    initials: 'RM',
    color: 'from-[#0B1F18] to-[#0D6848]',
  },
  {
    quote: 'Finally a campus marketplace that feels thoughtfully designed and trustworthy instead of cluttered chat groups.',
    name: 'Priya Nair',
    role: 'Design Sophomore',
    initials: 'PN',
    color: 'from-[#D96B4C] to-[#C25537]',
  },
];

const LandingPage = () => {
  const [cart, setCart] = useState(loadCart);
  const [products, setProducts] = useState([]);
  const [wishlistIds, setWishlistIds] = useState(() => loadWishlist().map(getProductKey));
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeCondition, setActiveCondition] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    setProducts([...productsData, ...loadListings()]);
  }, []);

  useEffect(() => {
    const syncCart = () => setCart(loadCart());
    const syncWish = () => setWishlistIds(loadWishlist().map(getProductKey));
    const onFilterSaved = () => {
      setShowSavedOnly(true);
      setActiveCategory('All');
    };
    window.addEventListener('hc_cart_updated', syncCart);
    window.addEventListener('hc_wishlist_updated', syncWish);
    window.addEventListener('hc_filter_saved', onFilterSaved);
    return () => {
      window.removeEventListener('hc_cart_updated', syncCart);
      window.removeEventListener('hc_wishlist_updated', syncWish);
      window.removeEventListener('hc_filter_saved', onFilterSaved);
    };
  }, []);

  const addToCart = (p) => {
    const next = [...loadCart(), p];
    setCart(next);
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event('hc_cart_updated'));
      window.dispatchEvent(
        new CustomEvent('hc_toast', {
          detail: {
            message: `${p.product_title || p.title} added to bag`,
            type: 'success',
          },
        })
      );
    } catch {}
  };

  const categories = useMemo(() => {
    return Object.entries(CATEGORY_IMAGES).map(([name, image]) => {
      const normalized = name.toLowerCase().replace(/\s+/g, '_');
      const count = products.filter((p) => {
        const pc = String(p.category || '').toLowerCase().replace(/\s+/g, '_');
        return pc === normalized;
      }).length;
      return { id: name, name, image, count };
    });
  }, [products]);

  const filterTabs = useMemo(() => {
    const cats = ['All', 'Furniture', 'Clothes', 'Kitchen Appliances', 'Study Material', 'Beddings', 'Electronics'];
    return cats;
  }, []);

  const trending = useMemo(() => {
    const flagged = products.filter((p) => p.trending);
    return (flagged.length >= 4 ? flagged : products).slice(0, 4);
  }, [products]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (showSavedOnly) {
      list = list.filter((p) => wishlistIds.includes(getProductKey(p)));
    }

    if (activeCategory !== 'All') {
      const target = activeCategory.toLowerCase().replace(/\s+/g, '_');
      list = list.filter(
        (p) => String(p.category || '').toLowerCase().replace(/\s+/g, '_') === target
      );
    }

    if (activeCondition !== 'All') {
      list = list.filter((p) => (p.condition || 'Used') === activeCondition);
    }

    switch (sortBy) {
      case 'price_asc':
        list.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
        break;
      case 'price_desc':
        list.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
        break;
      case 'title':
        list.sort((a, b) =>
          String(a.product_title || a.title || '').localeCompare(
            String(b.product_title || b.title || '')
          )
        );
        break;
      default:
        break;
    }

    return list;
  }, [products, activeCategory, activeCondition, sortBy, showSavedOnly, wishlistIds]);

  const ecoPoints = cart.length * 120 + 240;
  const savedRupees = cart.reduce((s, p) => s + Math.round((Number(p.price) || 0) * 0.65), 0);
  const co2Saved = Math.max(4.5, Math.round(cart.length * 3.8 * 10) / 10 + 4.5);
  const tierProgress = Math.min(100, Math.round((ecoPoints % 1000) / 10));
  const tierName = ecoPoints >= 1000 ? 'Forest Guardian' : ecoPoints >= 500 ? 'Green Sprout' : 'Eco Seedling';

  const heroFeaturedA = products[0];
  const heroFeaturedB = products[10] || products[1];

  const scrollToCatalog = () => {
    const el = document.getElementById('marketplace-catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen bg-[#F7F5F0] text-[#0B1F18] flex flex-col">
      {/* Top Announcement Marquee */}
      <div className="bg-[#0B1F18] text-[#D6F5E6] py-2 overflow-hidden marquee-wrapper border-b border-emerald-950">
        <div className="marquee-track flex items-center gap-10 whitespace-nowrap text-[11px] font-semibold tracking-[0.08em] uppercase">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-3">
              <Sparkles size={11} className="text-[#42BE8C]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <Navbar />

      <main className="flex-1">
        {/* ================= EDITORIAL HERO ================= */}
        <section className="relative hero-mesh overflow-hidden border-b border-[#E7E2D8]">
          {/* Soft ambient animated orbs */}
          <div className="pointer-events-none absolute top-[-120px] right-[-80px] w-[480px] h-[480px] rounded-full bg-emerald-300/25 blur-[100px] animate-blob" />
          <div className="pointer-events-none absolute bottom-[-100px] left-[-60px] w-[380px] h-[380px] rounded-full bg-[#E88B6E]/15 blur-[95px] animate-blob" style={{ animationDelay: '4s' }} />
          <div className="pointer-events-none absolute inset-0 noise-overlay opacity-70" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-7 space-y-7">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/85 backdrop-blur-md border border-[#E0DACD] shadow-sm text-xs font-bold text-[#0D6848]"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1CA26F] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#108259]" />
                  </span>
                  Circular Campus Marketplace • Season &apos;26
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: EASE_EDITORIAL }}
                  className="text-[42px] xs:text-[52px] sm:text-[64px] lg:text-[72px] font-extrabold text-[#0B1F18] leading-[1.02] tracking-[-0.03em]"
                >
                  Give great things a{' '}
                  <span className="font-editorial italic font-normal text-[#0D6848] block sm:inline">
                    second chapter.
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.16, ease: EASE_EDITORIAL }}
                  className="text-base sm:text-lg text-[#4B5D55] leading-relaxed max-w-xl"
                >
                  Discover thoughtfully curated pre-loved furniture, electronics, textbooks, and wardrobe staples from verified students — priced honestly for campus life.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.24, ease: EASE_EDITORIAL }}
                  className="flex flex-wrap items-center gap-3.5 pt-1"
                >
                  <button
                    type="button"
                    onClick={scrollToCatalog}
                    className="btn-shimmer inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#0B1F18] hover:bg-[#0D6848] text-white font-bold text-sm tracking-wide shadow-elevated transition-all duration-300 hover:-translate-y-0.5"
                  >
                    Explore Marketplace
                    <ArrowRight size={17} />
                  </button>
                  <Link
                    to="/add-listing"
                    className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white hover:bg-[#EFECE5] text-[#0B1F18] font-bold text-sm border border-[#DDD6C8] shadow-sm transition-all duration-300 hover:-translate-y-0.5 no-underline"
                  >
                    Start Selling
                    <ArrowUpRight size={17} className="text-[#0D6848]" />
                  </Link>
                </motion.div>

                {/* Social Proof Strip */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.36 }}
                  className="flex flex-wrap items-center gap-5 pt-4 border-t border-[#E4DFD5]/80 max-w-lg"
                >
                  <div className="flex -space-x-2.5">
                    {['AK', 'SR', 'PN', 'VD'].map((init, i) => (
                      <div
                        key={init}
                        className="w-9 h-9 rounded-full ring-2 ring-[#F7F5F0] flex items-center justify-center text-[11px] font-bold text-white shadow-sm"
                        style={{
                          background: ['#0D6848', '#1CA26F', '#D96B4C', '#0B1F18'][i],
                        }}
                      >
                        {init}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={13} className="fill-current" />
                      ))}
                      <span className="ml-1 text-xs font-extrabold text-[#0B1F18]">4.9/5</span>
                    </div>
                    <p className="text-xs text-[#5B6C64] font-medium">
                      Trusted by 2,400+ campus buyers &amp; sellers
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Right Layered Editorial Collage */}
              <div className="lg:col-span-5 relative">
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.15, ease: EASE_EDITORIAL }}
                  className="relative mx-auto max-w-md lg:max-w-none"
                >
                  {/* Main Hero Card */}
                  <div className="relative rounded-[28px] overflow-hidden shadow-elevated border border-white/80 bg-white aspect-[4/4.3]">
                    <img
                      src={heroFeaturedA?.image || CATEGORY_IMAGES.Furniture}
                      alt="Curated living space"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071A14]/75 via-[#071A14]/10 to-transparent" />

                    {/* Caption pill inside photo */}
                    {heroFeaturedA && (
                      <Link
                        to={`/product/${heroFeaturedA.id}`}
                        className="absolute left-5 right-5 bottom-5 glass-card rounded-2xl p-3.5 flex items-center justify-between gap-3 no-underline hover:bg-white transition-colors group"
                      >
                        <div className="min-w-0">
                          <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0D6848]">
                            Editor&apos;s Pick
                          </div>
                          <div className="text-sm font-extrabold text-[#0B1F18] truncate">
                            {heroFeaturedA.title}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-base font-extrabold text-[#0B1F18] tabular-nums">
                            ₹{heroFeaturedA.price}
                          </span>
                          <span className="w-8 h-8 rounded-full bg-[#0B1F18] text-white flex items-center justify-center group-hover:bg-[#108259] transition-colors">
                            <ArrowUpRight size={15} />
                          </span>
                        </div>
                      </Link>
                    )}
                  </div>

                  {/* Floating Mini Product Card (top-right on desktop) */}
                  {heroFeaturedB && (
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="hidden sm:block absolute -top-5 -right-5 w-44 bg-white rounded-2xl p-2.5 shadow-elevated border border-[#EAE5DC]"
                    >
                      <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F2EFE8] mb-2">
                        <img
                          src={heroFeaturedB.image}
                          alt={heroFeaturedB.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="px-1">
                        <div className="text-[11px] font-bold text-[#0B1F18] truncate">{heroFeaturedB.title}</div>
                        <div className="flex items-center justify-between mt-0.5">
                          <span className="text-xs font-extrabold text-[#0D6848] tabular-nums">₹{heroFeaturedB.price}</span>
                          <span className="text-[10px] font-semibold text-[#78877F]">Like New</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Floating Live Eco Points Widget */}
                  <motion.div
                    animate={{ y: [0, 7, 0] }}
                    transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                    className="mt-4 sm:mt-0 sm:absolute sm:-bottom-7 sm:-left-8 w-full sm:w-64 rounded-2xl forest-mesh text-white p-4 shadow-elevated border border-emerald-400/20"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-emerald-400/20 flex items-center justify-center">
                          <Leaf size={16} className="text-[#7CD8B1]" />
                        </div>
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#7CD8B1]">
                            {tierName}
                          </div>
                          <div className="text-xs text-white/70">Your Eco Impact</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-extrabold tabular-nums leading-none">{ecoPoints}</div>
                        <div className="text-[10px] text-white/60 mt-0.5">pts</div>
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/15 overflow-hidden mb-2.5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${tierProgress}%` }}
                        transition={{ duration: 1.1, delay: 0.4, ease: EASE_EDITORIAL }}
                        className="h-full rounded-full bg-gradient-to-r from-[#42BE8C] to-[#B0EAD0]"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-white/75 tabular-nums">
                      <span>~{co2Saved} kg CO₂ saved</span>
                      <span className="text-[#7CD8B1] font-semibold">₹{savedRupees} off retail</span>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ANIMATED KPI STATS ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {[
              { icon: Repeat, label: 'Items Rehomed', value: 4820, suffix: '+', color: 'text-[#0D6848] bg-emerald-50' },
              { icon: Users, label: 'Active Students', value: 2450, suffix: '+', color: 'text-[#0B1F18] bg-[#EFECE5]' },
              { icon: TrendingUp, label: 'Average Savings', value: 64, suffix: '%', color: 'text-[#C25537] bg-orange-50' },
              { icon: Award, label: 'CO₂ Prevented', value: 12480, suffix: ' kg', color: 'text-[#0D6848] bg-teal-50' },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <FadeIn key={stat.label} delay={i * 0.06}>
                  <div className="bg-white rounded-2xl border border-[#E6E0D5] p-5 shadow-soft hover:shadow-elevated transition-shadow flex items-center gap-4">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${stat.color}`}>
                      <Icon size={20} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xl sm:text-2xl font-extrabold text-[#0B1F18] leading-tight">
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="text-xs font-medium text-[#64756D] truncate">{stat.label}</div>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </section>

        {/* ================= EDITORIAL CATEGORIES ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
          <FadeIn>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D6848] mb-2">
                  Curated Aisles
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F18]">
                  Browse by{' '}
                  <span className="font-editorial italic font-normal text-[#0D6848]">category</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setShowSavedOnly(false);
                  scrollToCatalog();
                }}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B1F18] hover:text-[#0D6848] transition-colors self-start sm:self-auto"
              >
                View all items
                <ArrowRight size={15} />
              </button>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5" stagger={0.04}>
            {categories.map((cat) => (
              <StaggerItem key={cat.id}>
                <Link
                  to={`/category/${encodeURIComponent(cat.name)}`}
                  className="group relative block rounded-2xl overflow-hidden aspect-[4/4.6] bg-[#0B1F18] no-underline shadow-soft hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border border-[#E6E0D5]"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071A14]/90 via-[#071A14]/25 to-transparent" />
                  <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight size={13} />
                  </div>
                  <div className="absolute inset-x-3 bottom-3">
                    <div className="text-[13px] font-bold text-white leading-tight capitalize">
                      {cat.name}
                    </div>
                    <div className="text-[10px] font-medium text-[#B0EAD0] mt-0.5 tabular-nums">
                      {cat.count > 0 ? `${cat.count} items` : 'Explore'}
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* ================= TRENDING SHOWCASE ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
          <FadeIn>
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#C25537] mb-2">
                  <Flame size={13} />
                  Most Wanted
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F18]">
                  Trending on{' '}
                  <span className="font-editorial italic font-normal text-[#0D6848]">campus</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={scrollToCatalog}
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-[#0B1F18] hover:text-[#0D6848] transition-colors"
              >
                See full catalog
                <ArrowRight size={15} />
              </button>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" stagger={0.07}>
            {trending.map((p) => (
              <StaggerItem key={getProductKey(p)}>
                <ProductCard product={p} onAddToCart={addToCart} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* ================= CAMPAIGN BANNER CAROUSEL ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
          <FadeIn>
            <BannerCarousel />
          </FadeIn>
        </section>

        {/* ================= FULL INTERACTIVE CATALOG ================= */}
        <section id="marketplace-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 scroll-mt-24">
          <FadeIn>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0D6848] mb-2">
                  <Sparkles size={13} />
                  Full Catalog
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F18]">
                  Explore{' '}
                  <span className="font-editorial italic font-normal text-[#0D6848]">
                    {showSavedOnly ? 'your saved finds' : 'everything available'}
                  </span>
                </h2>
              </div>

              {/* Sort & Condition Controls */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowSavedOnly((v) => !v)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold border transition-all ${
                    showSavedOnly
                      ? 'bg-[#D96B4C] border-[#D96B4C] text-white shadow-sm'
                      : 'bg-white border-[#DDD6C8] text-[#2B3D35] hover:border-[#D96B4C]/50'
                  }`}
                >
                  <Heart size={14} className={showSavedOnly ? 'fill-current' : ''} />
                  Saved ({wishlistIds.length})
                </button>

                <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#DDD6C8] text-xs font-semibold text-[#2B3D35]">
                  <SlidersHorizontal size={13} className="text-[#0D6848]" />
                  <select
                    value={activeCondition}
                    onChange={(e) => setActiveCondition(e.target.value)}
                    aria-label="Filter by condition"
                    className="bg-transparent outline-none cursor-pointer pr-1"
                  >
                    <option value="All">Any condition</option>
                    <option value="New">New</option>
                    <option value="Like New">Like New</option>
                    <option value="Used">Used</option>
                  </select>
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                  className="px-4 py-2.5 rounded-full bg-white border border-[#DDD6C8] text-xs font-semibold text-[#2B3D35] outline-none cursor-pointer hover:border-[#108259] transition-colors"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="title">Alphabetical (A–Z)</option>
                </select>
              </div>
            </div>

            {/* Category Filter Pills with Framer Motion layoutId */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-7">
              {filterTabs.map((tab) => {
                const active = activeCategory === tab && !showSavedOnly;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setShowSavedOnly(false);
                      setActiveCategory(tab);
                      setVisibleCount(12);
                    }}
                    className={`relative shrink-0 px-4 py-2 rounded-full text-xs sm:text-[13px] font-bold transition-colors ${
                      active ? 'text-white' : 'text-[#44564E] hover:text-[#0B1F18] bg-white/80 border border-[#E4DFD5]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="catalog-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-[#0B1F18] rounded-full shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
              <span className="ml-auto hidden sm:inline text-xs font-semibold text-[#6B7A72] tabular-nums shrink-0 pl-3">
                Showing {Math.min(visibleCount, filteredProducts.length)} of {filteredProducts.length}
              </span>
            </div>
          </FadeIn>

          <AnimatePresence mode="popLayout">
            {filteredProducts.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-white rounded-[26px] border border-dashed border-[#D3CBBF] p-14 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#F2EFE8] flex items-center justify-center mx-auto mb-4 text-[#8C9992]">
                  {showSavedOnly ? <Heart size={28} /> : <Leaf size={28} />}
                </div>
                <h3 className="text-xl font-extrabold text-[#0B1F18] mb-2">
                  {showSavedOnly ? 'No saved items yet' : 'No matching items found'}
                </h3>
                <p className="text-sm text-[#64756D] max-w-sm mx-auto mb-6">
                  {showSavedOnly
                    ? 'Tap the heart icon on any product to build your personal wishlist.'
                    : 'Try resetting your filters or explore another category.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowSavedOnly(false);
                    setActiveCategory('All');
                    setActiveCondition('All');
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#0B1F18] text-white text-sm font-bold hover:bg-[#0D6848] transition-colors"
                >
                  Show All Items
                </button>
              </motion.div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
              >
                {filteredProducts.slice(0, visibleCount).map((p) => (
                  <motion.div
                    key={getProductKey(p)}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                  >
                    <ProductCard product={p} onAddToCart={addToCart} variant="featured" />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {filteredProducts.length > visibleCount && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 12)}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-[#0B1F18] text-[#0B1F18] hover:text-white border border-[#CFC7B7] font-bold text-sm shadow-soft transition-all duration-300"
              >
                Load More Items ({filteredProducts.length - visibleCount} remaining)
                <ArrowRight size={15} />
              </button>
            </div>
          )}
        </section>

        {/* ================= HOW IT WORKS ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D6848] mb-2">
                Simple &amp; Circular
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F18]">
                How EcoFinds{' '}
                <span className="font-editorial italic font-normal text-[#0D6848]">works</span>
              </h2>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" stagger={0.1}>
            {[
              {
                step: '01',
                icon: Upload,
                title: 'List in 60 seconds',
                desc: 'Snap a photo, set a fair student price, and describe its condition. Zero listing fees ever.',
              },
              {
                step: '02',
                icon: ShieldCheck,
                title: 'Connect securely',
                desc: 'Verified campus members browse, save favorites, and place orders directly with transparent pickup details.',
              },
              {
                step: '03',
                icon: Leaf,
                title: 'Reuse & earn points',
                desc: 'Every purchase prevents landfill waste, saves you cash, and levels up your Eco Impact tier.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.step}>
                  <div className="eco-card p-8 h-full relative overflow-hidden group">
                    <span className="font-mono text-5xl font-bold text-[#EFECE5] group-hover:text-emerald-100 transition-colors absolute top-5 right-6 select-none">
                      {item.step}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-[#EEFBF5] border border-emerald-200/70 flex items-center justify-center text-[#0D6848] mb-6 relative z-10 group-hover:scale-110 transition-transform">
                      <Icon size={22} />
                    </div>
                    <h3 className="text-xl font-extrabold text-[#0B1F18] mb-2.5 relative z-10">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#5A6B63] leading-relaxed relative z-10">
                      {item.desc}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </section>

        {/* ================= DUAL EDITORIAL CTA ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24">
          <div className="grid md:grid-cols-2 gap-6">
            <FadeIn>
              <div className="relative h-full overflow-hidden rounded-[28px] forest-mesh p-8 sm:p-10 text-white shadow-elevated group">
                <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-emerald-400/20 blur-3xl group-hover:scale-110 transition-transform duration-700" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#7CD8B1] text-xs font-bold w-fit mb-6">
                    <Users size={13} />
                    Community Perks
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-extrabold leading-[1.08] mb-3">
                    Join our circular{' '}
                    <span className="font-editorial italic font-normal text-[#7CD8B1]">community</span>
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed mb-7 max-w-md">
                    Unlock early access to move-out drops, faster Eco Point rewards, and exclusive campus bundles.
                  </p>
                  <ul className="space-y-2.5 mb-8 text-sm text-white/90">
                    {['Early access to curated drops', 'Verified student-only pricing', 'Accelerated Eco Impact badges'].map((txt) => (
                      <li key={txt} className="flex items-center gap-2.5">
                        <CheckCircle2 size={17} className="text-[#42BE8C] shrink-0" />
                        {txt}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/signup"
                    className="btn-shimmer mt-auto w-fit inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#0B1F18] hover:bg-[#D6F5E6] font-bold text-sm transition-colors no-underline shadow-lg"
                  >
                    Create Free Account
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="relative h-full overflow-hidden rounded-[28px] bg-[#EFECE5] border border-[#DFD8CB] p-8 sm:p-10 text-[#0B1F18] shadow-soft group">
                <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#D96B4C]/15 blur-3xl group-hover:scale-110 transition-transform duration-700" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D96B4C]/12 border border-[#D96B4C]/25 text-[#C25537] text-xs font-bold w-fit mb-6">
                    <TrendingUp size={13} />
                    Sell With Zero Fees
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-extrabold leading-[1.08] mb-3">
                    Turn dorm clutter into{' '}
                    <span className="font-editorial italic font-normal text-[#C25537]">instant cash</span>
                  </h3>
                  <p className="text-sm text-[#54655D] leading-relaxed mb-7 max-w-md">
                    Don&apos;t toss perfectly good furniture, jackets, or books. Pass them to someone who needs them today.
                  </p>
                  <ul className="space-y-2.5 mb-8 text-sm text-[#24362E]">
                    {['100% of earnings stay with you', 'Reach local buyers instantly', 'Effortless listing management'].map((txt) => (
                      <li key={txt} className="flex items-center gap-2.5">
                        <CheckCircle2 size={17} className="text-[#C25537] shrink-0" />
                        {txt}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/add-listing"
                    className="btn-shimmer mt-auto w-fit inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0B1F18] text-white hover:bg-[#0D6848] font-bold text-sm transition-colors no-underline shadow-lg"
                  >
                    List Your First Item
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ================= TESTIMONIALS ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24">
          <FadeIn>
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D6848] mb-2">
                  Student Voices
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F18]">
                  Loved across{' '}
                  <span className="font-editorial italic font-normal text-[#0D6848]">campus</span>
                </h2>
              </div>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" stagger={0.08}>
            {testimonials.map((t) => (
              <StaggerItem key={t.name}>
                <div className="eco-card p-7 h-full flex flex-col">
                  <Quote size={24} className="text-[#D6CFC0] mb-4" />
                  <p className="text-[15px] text-[#263830] leading-relaxed mb-6 flex-1">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3.5 pt-4 border-t border-[#F0ECE3]">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} text-white flex items-center justify-center text-xs font-extrabold`}>
                      {t.initials}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#0B1F18]">{t.name}</div>
                      <div className="text-xs text-[#6B7A72]">{t.role}</div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;

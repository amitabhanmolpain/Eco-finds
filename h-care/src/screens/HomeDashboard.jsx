import React, { useState, useEffect, useMemo, useContext } from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf,
  Plus,
  Heart,
  Package,
  Tag,
  ShoppingBag,
  SlidersHorizontal,
  Search,
  Sparkles,
  ArrowRight,
  Clock,
  CheckCircle2,
  User,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import productsData from '../constants/products';
import { CATEGORY_IMAGES } from '../utils/categoryImages';
import { loadWishlist, getProductKey } from '../utils/wishlist';
import { currentUser } from '../utils/auth';
import { ProductContext } from '../../context/ProductContext';
import { OrderContext } from '../../context/OrderContext';

const CART_KEY = 'hc_cart';

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    return [];
  }
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

const HomeDashboard = () => {
  const { products: apiProducts, getUserProducts } = useContext(ProductContext);
  const { orders, getUserOrders } = useContext(OrderContext);

  const [user, setUser] = useState(null);
  const [myListings, setMyListings] = useState([]);
  const [cart, setCart] = useState(loadCart);
  const [wishlistIds, setWishlistIds] = useState(() => loadWishlist().map(getProductKey));

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeCondition, setActiveCondition] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    let active = true;
    const loadMemberData = async () => {
      const [userData, userProds] = await Promise.all([
        currentUser(),
        getUserProducts(),
        getUserOrders(),
      ]);
      if (!active) return;
      if (userData) setUser(userData);
      if (Array.isArray(userProds)) setMyListings(userProds);
    };
    loadMemberData();
    return () => {
      active = false;
    };
  }, [getUserProducts, getUserOrders]);

  useEffect(() => {
    const syncCart = () => setCart(loadCart());
    const syncWish = () => setWishlistIds(loadWishlist().map(getProductKey));
    const onFilterSaved = () => {
      setShowSavedOnly(true);
      setActiveCategory('All');
      const el = document.getElementById('member-catalog');
      if (el) el.scrollIntoView({ behavior: 'auto' });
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

  const allProducts = useMemo(() => {
    const merged = [...(apiProducts || []), ...productsData];
    const seen = new Set();
    return merged.filter((item) => {
      const key = getProductKey(item);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [apiProducts]);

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
    } catch (err) {
      console.warn('Unable to update bag:', err);
    }
  };

  const filteredProducts = useMemo(() => {
    let list = [...allProducts];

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

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter((p) => {
        const title = (p.product_title || p.title || '').toLowerCase();
        const cat = (p.category || '').toLowerCase();
        const desc = (p.description || '').toLowerCase();
        return title.includes(q) || cat.includes(q) || desc.includes(q);
      });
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
  }, [allProducts, showSavedOnly, wishlistIds, activeCategory, activeCondition, searchQuery, sortBy]);

  const picks = useMemo(() => {
    const trending = allProducts.filter((p) => p.trending);
    return (trending.length >= 4 ? trending : allProducts).slice(0, 4);
  }, [allProducts]);

  const displayName = user?.display_name || user?.username || 'Member';
  const firstName = displayName.split(' ')[0];
  const orderCount = orders?.length || 0;
  const listingCount = myListings.length;
  const ecoPoints = orderCount * 150 + listingCount * 100 + cart.length * 60 + 240;
  const tierName = ecoPoints >= 1000 ? 'Forest Guardian' : ecoPoints >= 500 ? 'Green Sprout' : 'Eco Seedling';
  const tierPct = Math.min(100, Math.round((ecoPoints % 1000) / 10));
  const recentOrder = orders?.[0];

  const categories = Object.keys(CATEGORY_IMAGES);
  const filterTabs = ['All', 'Furniture', 'Clothes', 'Kitchen Appliances', 'Study Material', 'Beddings', 'Electronics'];

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#0B1F18] flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* ================= MEMBER WELCOME HEADER ================= */}
        <section className="rounded-[26px] forest-mesh text-white p-7 sm:p-9 shadow-elevated border border-emerald-900/40">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/12 border border-white/18 text-[#7CD8B1] text-[11px] font-bold uppercase tracking-[0.14em]">
                <Sparkles size={12} />
                Member Dashboard • {tierName}
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                {getGreeting()},{' '}
                <span className="font-editorial italic font-normal text-[#7CD8B1]">
                  {firstName}.
                </span>
              </h1>
              <p className="text-sm text-white/75 leading-relaxed">
                Manage your listings, track active orders, and browse curated campus finds ready for pickup today.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/add-listing"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#42BE8C] hover:bg-[#7CD8B1] text-[#071A14] text-sm font-extrabold no-underline"
                >
                  <Plus size={16} />
                  List an Item
                </Link>
                <Link
                  to="/cart"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/12 hover:bg-white/20 text-white border border-white/20 text-sm font-bold no-underline"
                >
                  <ShoppingBag size={16} />
                  My Bag ({cart.length})
                </Link>
                <Link
                  to="/purchases"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-transparent hover:bg-white/10 text-white/90 text-sm font-semibold no-underline"
                >
                  <Package size={16} />
                  Orders
                </Link>
              </div>
            </div>

            {/* Compact Eco Impact Progress Box */}
            <div className="w-full lg:w-80 rounded-2xl bg-black/25 border border-white/12 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-400/20 flex items-center justify-center">
                    <Leaf size={18} className="text-[#7CD8B1]" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7CD8B1]">
                      Eco Points
                    </div>
                    <div className="text-2xl font-extrabold tabular-nums leading-none mt-0.5">
                      {ecoPoints}
                    </div>
                  </div>
                </div>
                <Link
                  to="/profile"
                  className="text-xs font-bold text-[#B0EAD0] hover:text-white no-underline"
                >
                  Profile →
                </Link>
              </div>
              <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  style={{ width: `${tierPct}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-[#42BE8C] to-[#B0EAD0]"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-white/70 tabular-nums">
                <span>{tierName}</span>
                <span>{1000 - (ecoPoints % 1000)} pts to next tier</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PERSONAL ACCOUNT KPI STRIP ================= */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Link to="/my-listings" className="eco-card p-5 flex items-center gap-4 no-underline text-inherit">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#0D6848] flex items-center justify-center shrink-0">
              <Tag size={20} />
            </div>
            <div>
              <div className="text-2xl font-extrabold tabular-nums leading-tight">{listingCount}</div>
              <div className="text-xs font-medium text-[#64756D]">My Listings</div>
            </div>
          </Link>

          <Link to="/purchases" className="eco-card p-5 flex items-center gap-4 no-underline text-inherit">
            <div className="w-11 h-11 rounded-xl bg-[#EFECE5] text-[#0B1F18] flex items-center justify-center shrink-0">
              <Package size={20} />
            </div>
            <div>
              <div className="text-2xl font-extrabold tabular-nums leading-tight">{orderCount}</div>
              <div className="text-xs font-medium text-[#64756D]">Orders Placed</div>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => {
              setShowSavedOnly(true);
              setActiveCategory('All');
              const el = document.getElementById('member-catalog');
              if (el) el.scrollIntoView({ behavior: 'auto' });
            }}
            className="eco-card p-5 flex items-center gap-4 text-left"
          >
            <div className="w-11 h-11 rounded-xl bg-orange-50 text-[#C25537] flex items-center justify-center shrink-0">
              <Heart size={20} />
            </div>
            <div>
              <div className="text-2xl font-extrabold tabular-nums leading-tight">{wishlistIds.length}</div>
              <div className="text-xs font-medium text-[#64756D]">Saved Items</div>
            </div>
          </button>

          <Link to="/profile" className="eco-card p-5 flex items-center gap-4 no-underline text-inherit">
            <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
              <User size={20} />
            </div>
            <div className="min-w-0">
              <div className="text-base font-extrabold truncate leading-tight">{displayName}</div>
              <div className="text-xs font-medium text-[#64756D]">Account Settings</div>
            </div>
          </Link>
        </section>

        {/* ================= RECENT ORDER + QUICK CATEGORIES ================= */}
        <section className="grid lg:grid-cols-12 gap-6">
          {/* Quick Category Pills Panel */}
          <div className="lg:col-span-8 eco-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-[#0B1F18]">Jump to Category</h2>
              <Link to="/" className="text-xs font-bold text-[#0D6848] hover:text-[#0B1F18] no-underline">
                View Public Showcase →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {categories.map((catName) => (
                <Link
                  key={catName}
                  to={`/category/${encodeURIComponent(catName)}`}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F7F5F0] border border-[#E6E0D5] hover:border-[#108259] no-underline text-inherit"
                >
                  <img
                    src={CATEGORY_IMAGES[catName]}
                    alt={catName}
                    className="w-11 h-11 rounded-lg object-cover shrink-0"
                  />
                  <span className="text-xs font-bold text-[#0B1F18] leading-tight">{catName}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Latest Order / Seller Status Card */}
          <div className="lg:col-span-4 eco-card p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-extrabold text-[#0B1F18]">Latest Activity</h2>
                <Clock size={16} className="text-[#6B7A72]" />
              </div>

              {recentOrder ? (
                <div className="p-4 rounded-2xl bg-[#F7F5F0] border border-[#E6E0D5] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-[#64756D]">
                      #{recentOrder._id?.slice(-6).toUpperCase()}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-[#0D6848] font-bold">
                      <CheckCircle2 size={11} />
                      {recentOrder.status}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-[#0B1F18] truncate">
                    {recentOrder.items?.[0]?.product_title || 'Recent Order'}
                  </div>
                  <div className="text-lg font-extrabold text-[#0D6848] tabular-nums">
                    ₹{Number(recentOrder.total_amount || 0).toLocaleString('en-IN')}
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-[#F7F5F0] border border-dashed border-[#D3CBBF] text-sm text-[#5A6B63]">
                  No orders yet. Pick your first pre-loved find below to earn Eco Points.
                </div>
              )}
            </div>

            <Link
              to={recentOrder ? '/purchases' : '/add-listing'}
              className="mt-4 inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-[#0B1F18] hover:bg-[#0D6848] text-white text-xs font-bold no-underline"
            >
              {recentOrder ? 'Track All Orders' : 'Create Your First Listing'}
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* ================= RECOMMENDED FOR YOU ================= */}
        <section>
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D6848] mb-1">
                Picked For You
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F18]">
                Recommended{' '}
                <span className="font-editorial italic font-normal text-[#0D6848]">finds</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {picks.map((p) => (
              <ProductCard key={getProductKey(p)} product={p} onAddToCart={addToCart} />
            ))}
          </div>
        </section>

        {/* ================= FULL INTERACTIVE MARKETPLACE FEED ================= */}
        <section id="member-catalog" className="pt-2">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D6848] mb-1">
                Live Marketplace
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F18]">
                {showSavedOnly ? 'Your Saved Items' : 'Browse All Listings'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C9992]" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter listings..."
                  className="eco-input pl-9 py-2 rounded-full text-xs w-48 sm:w-56"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowSavedOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border ${
                  showSavedOnly
                    ? 'bg-[#D96B4C] border-[#D96B4C] text-white'
                    : 'bg-white border-[#DDD6C8] text-[#2B3D35]'
                }`}
              >
                <Heart size={13} className={showSavedOnly ? 'fill-current' : ''} />
                Saved ({wishlistIds.length})
              </button>

              <div className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-white border border-[#DDD6C8] text-xs font-semibold text-[#2B3D35]">
                <SlidersHorizontal size={13} className="text-[#0D6848]" />
                <select
                  value={activeCondition}
                  onChange={(e) => setActiveCondition(e.target.value)}
                  className="bg-transparent outline-none cursor-pointer"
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
                className="px-3.5 py-2 rounded-full bg-white border border-[#DDD6C8] text-xs font-semibold text-[#2B3D35] outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="title">A–Z</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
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
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold ${
                    active
                      ? 'bg-[#0B1F18] text-white'
                      : 'bg-white border border-[#E4DFD5] text-[#44564E] hover:text-[#0B1F18]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
            <span className="ml-auto hidden sm:inline text-xs font-semibold text-[#6B7A72] tabular-nums shrink-0 pl-2">
              Showing {Math.min(visibleCount, filteredProducts.length)} of {filteredProducts.length}
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-[24px] border border-dashed border-[#D3CBBF] p-12 text-center">
              <p className="text-base font-bold text-[#0B1F18] mb-2">No items match your filters</p>
              <button
                type="button"
                onClick={() => {
                  setShowSavedOnly(false);
                  setActiveCategory('All');
                  setActiveCondition('All');
                  setSearchQuery('');
                }}
                className="px-5 py-2 rounded-full bg-[#0B1F18] text-white text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.slice(0, visibleCount).map((p) => (
                <ProductCard
                  key={getProductKey(p)}
                  product={p}
                  onAddToCart={addToCart}
                  variant="featured"
                />
              ))}
            </div>
          )}

          {filteredProducts.length > visibleCount && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 12)}
                className="px-7 py-3 rounded-full bg-white hover:bg-[#0B1F18] text-[#0B1F18] hover:text-white border border-[#CFC7B7] text-sm font-bold"
              >
                Load More ({filteredProducts.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomeDashboard;

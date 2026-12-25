import React, { useEffect, useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Package,
  Trash2,
  CheckCircle2,
  Leaf,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Truck,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FadeIn, EASE_EDITORIAL } from '../components/MotionPrimitives';
import { OrderContext } from '../../context/OrderContext';
import { isAuthenticated } from '../utils/auth';

const CART_KEY = 'hc_cart';

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    return [];
  }
}

const Cart = () => {
  const [items, setItems] = useState(loadCart);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [address, setAddress] = useState({
    street: '',
    city: '',
    state: '',
    postal_code: '',
    country: 'India',
  });
  const navigate = useNavigate();
  const { createOrder, loading } = useContext(OrderContext);

  useEffect(() => {
    const handler = () => setItems(loadCart());
    window.addEventListener('hc_cart_updated', handler);
    return () => window.removeEventListener('hc_cart_updated', handler);
  }, []);

  const removeItem = (index) => {
    const next = items.slice();
    next.splice(index, 1);
    localStorage.setItem(CART_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event('hc_cart_updated'));
    setItems(next);
    window.dispatchEvent(
      new CustomEvent('hc_toast', { detail: { message: 'Removed from bag', type: 'info' } })
    );
  };

  const clearCartLocal = () => {
    localStorage.removeItem(CART_KEY);
    window.dispatchEvent(new Event('hc_cart_updated'));
    setItems([]);
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddress({ ...address, [name]: value });
  };

  const validateAddress = () => {
    if (
      !address.street.trim() ||
      !address.city.trim() ||
      !address.state.trim() ||
      !address.postal_code.trim()
    ) {
      window.dispatchEvent(
        new CustomEvent('hc_toast', { detail: { message: 'Please fill all required address fields', type: 'error' } })
      );
      return false;
    }
    return true;
  };

  const handleCheckout = async () => {
    if (items.length === 0) return;

    if (!isAuthenticated()) {
      window.dispatchEvent(
        new CustomEvent('hc_toast', {
          detail: { message: 'Please sign in to place your order', type: 'info' },
        })
      );
      navigate('/login');
      return;
    }

    if (!showAddressForm) {
      setShowAddressForm(true);
      return;
    }

    if (!validateAddress()) return;

    const total = items.reduce((s, it) => s + (Number(it.price) || 0), 0);
    const orderData = items.map((item) => ({
      _id: item._id || item.id,
      product_title: item.product_title || item.title,
      price: item.price,
      quantity: item.quantity || 1,
      category: item.category,
      seller: item.seller || item.seller_id,
      seller_name: item.seller_name || item.seller,
      image: item.image,
    }));

    const result = await createOrder(orderData, address, total);
    if (result) {
      localStorage.removeItem(CART_KEY);
      window.dispatchEvent(new Event('hc_cart_updated'));
      setItems([]);
      setShowAddressForm(false);
      setAddress({ street: '', city: '', state: '', postal_code: '', country: 'India' });
      navigate('/purchases');
    }
  };

  const total = items.reduce((s, it) => s + (Number(it.price) || 0), 0);
  const retailSavings = Math.round(total * 0.65);
  const co2Saved = Math.round(items.length * 3.8 * 10) / 10;
  const ecoEarned = items.length * 120;

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <Link
                to="/home"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D6848] hover:text-[#0B1F18] mb-2 no-underline"
              >
                <ArrowLeft size={14} />
                Continue Shopping
              </Link>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F18]">
                Your Shopping{' '}
                <span className="font-editorial italic font-normal text-[#0D6848]">bag</span>
              </h1>
            </div>

            {items.length > 0 && (
              <div className="flex items-center gap-3 text-xs font-bold">
                <span className="px-3 py-1.5 rounded-full bg-[#0B1F18] text-white">1. Bag</span>
                <span className="w-5 h-px bg-[#CFC7B8]" />
                <span
                  className={`px-3 py-1.5 rounded-full transition-colors ${
                    showAddressForm ? 'bg-[#0B1F18] text-white' : 'bg-[#EFECE5] text-[#78877F]'
                  }`}
                >
                  2. Delivery
                </span>
                <span className="w-5 h-px bg-[#CFC7B8]" />
                <span className="px-3 py-1.5 rounded-full bg-[#EFECE5] text-[#78877F]">3. Done</span>
              </div>
            )}
          </div>
        </FadeIn>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[28px] border border-dashed border-[#D3CBBF] p-14 sm:p-20 text-center"
          >
            <div className="w-20 h-20 rounded-3xl bg-[#F2EFE8] flex items-center justify-center mx-auto mb-5 text-[#8C9992]">
              <ShoppingBag size={36} />
            </div>
            <h2 className="text-2xl font-extrabold text-[#0B1F18] mb-2">Your bag is empty</h2>
            <p className="text-sm text-[#64756D] max-w-sm mx-auto mb-8">
              Discover affordable furniture, textbooks, electronics, and clothing curated for students.
            </p>
            <Link
              to="/home"
              className="btn-shimmer inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#0B1F18] hover:bg-[#0D6848] text-white text-sm font-bold no-underline shadow-lg transition-colors"
            >
              <Leaf size={17} />
              Explore Marketplace
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Items & Delivery Form */}
            <div className="lg:col-span-8 space-y-4">
              <AnimatePresence mode="popLayout">
                {items.map((it, i) => (
                  <motion.div
                    key={`${it._id || it.id}-${i}`}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -30, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                    className="eco-card p-4 sm:p-5 flex items-center gap-4 sm:gap-6"
                  >
                    <Link
                      to={`/product/${it._id || it.id}`}
                      className="w-24 h-24 sm:w-28 sm:h-24 rounded-2xl bg-[#F2EFE8] overflow-hidden shrink-0"
                    >
                      {it.image ? (
                        <img
                          src={it.image}
                          alt={it.product_title || it.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#8C9992]">
                          <Package size={28} />
                        </div>
                      )}
                    </Link>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7A72]">
                          {String(it.category || '').replace(/_/g, ' ')}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#EEFBF5] text-[#0D6848] text-[10px] font-bold">
                          {it.condition || 'Used'}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0B1F18] truncate">
                        {it.product_title || it.title}
                      </h3>
                      <div className="text-xs text-[#6B7A72] mt-1">
                        Seller: {it.seller_name || it.seller || 'Verified Student'}
                      </div>
                    </div>

                    <div className="text-right shrink-0 flex flex-col items-end gap-2">
                      <div className="text-xl sm:text-2xl font-extrabold text-[#0B1F18] tabular-nums">
                        ₹{Number(it.price || 0).toLocaleString('en-IN')}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(i)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8C9992] hover:text-rose-600 transition-colors"
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Delivery Form */}
              <AnimatePresence>
                {showAddressForm && (
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    className="bg-white rounded-[26px] border border-[#E6E0D5] p-6 sm:p-8 shadow-elevated mt-6"
                  >
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#F0ECE3]">
                      <div className="w-10 h-10 rounded-xl bg-[#EEFBF5] text-[#0D6848] flex items-center justify-center">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <h2 className="text-lg font-extrabold text-[#0B1F18]">Delivery / Pickup Details</h2>
                        <p className="text-xs text-[#64756D]">Where should we coordinate your handoff?</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">
                          Street / Hostel Block *
                        </label>
                        <input
                          name="street"
                          value={address.street}
                          onChange={handleAddressChange}
                          placeholder="Hostel Block B, Room 204 or Street Address"
                          className="eco-input"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">
                          City *
                        </label>
                        <input
                          name="city"
                          value={address.city}
                          onChange={handleAddressChange}
                          placeholder="Bengaluru"
                          className="eco-input"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">
                          State *
                        </label>
                        <input
                          name="state"
                          value={address.state}
                          onChange={handleAddressChange}
                          placeholder="Karnataka"
                          className="eco-input"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">
                          Postal Code *
                        </label>
                        <input
                          name="postal_code"
                          value={address.postal_code}
                          onChange={handleAddressChange}
                          placeholder="560064"
                          className="eco-input"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">
                          Country
                        </label>
                        <input
                          name="country"
                          value={address.country}
                          onChange={handleAddressChange}
                          className="eco-input"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Sticky Order Summary */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <div className="bg-white rounded-[26px] border border-[#E6E0D5] p-6 sm:p-7 shadow-elevated">
                <h2 className="text-lg font-extrabold text-[#0B1F18] mb-5">Order Summary</h2>

                <div className="space-y-3 text-sm pb-5 border-b border-[#F0ECE3]">
                  <div className="flex justify-between text-[#5A6B63]">
                    <span>Items ({items.length})</span>
                    <span className="font-bold text-[#0B1F18] tabular-nums">
                      ₹{total.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#5A6B63]">
                    <span>Campus Pickup</span>
                    <span className="font-bold text-[#0D6848]">Free</span>
                  </div>
                  <div className="flex justify-between text-[#5A6B63]">
                    <span>Est. Savings vs Retail</span>
                    <span className="font-bold text-[#C25537] tabular-nums">
                      −₹{retailSavings.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="py-5 flex items-baseline justify-between">
                  <span className="font-bold text-[#0B1F18]">Total</span>
                  <span className="text-3xl font-extrabold text-[#0B1F18] tabular-nums">
                    ₹{total.toLocaleString('en-IN')}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  disabled={loading}
                  className="btn-shimmer w-full py-4 rounded-full bg-[#0B1F18] hover:bg-[#0D6848] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50"
                >
                  {loading ? (
                    'Placing Order…'
                  ) : showAddressForm ? (
                    <>
                      <CheckCircle2 size={18} />
                      Confirm &amp; Place Order
                    </>
                  ) : (
                    <>
                      Proceed to Delivery
                      <ArrowRight size={17} />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={clearCartLocal}
                  className="w-full mt-3 py-2.5 text-xs font-bold text-[#8C9992] hover:text-rose-600 transition-colors"
                >
                  Clear Bag
                </button>

                <div className="mt-5 pt-5 border-t border-[#F0ECE3] space-y-2 text-xs text-[#5A6B63]">
                  <div className="flex items-center gap-2">
                    <Truck size={14} className="text-[#0D6848]" />
                    <span>Zero delivery fees for campus pickup</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={14} className="text-[#0D6848]" />
                    <span>Protected order confirmation</span>
                  </div>
                </div>
              </div>

              {/* Impact badge */}
              <div className="rounded-[22px] forest-mesh text-white p-5 flex items-center gap-4 shadow-soft">
                <div className="w-11 h-11 rounded-xl bg-emerald-400/20 flex items-center justify-center shrink-0">
                  <Sparkles size={20} className="text-[#7CD8B1]" />
                </div>
                <div className="text-xs leading-relaxed">
                  <div className="font-bold text-[#7CD8B1] mb-0.5">
                    +{ecoEarned} Eco Points with this order
                  </div>
                  <div className="text-white/75">
                    Saves ~{co2Saved} kg CO₂ from new manufacturing.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Cart;

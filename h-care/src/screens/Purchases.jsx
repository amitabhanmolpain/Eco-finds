import React, { useEffect, useState, useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package,
  Search,
  ShoppingBag,
  MapPin,
  Calendar,
  ChevronDown,
  Leaf,
  CheckCircle2,
  Clock,
  Truck,
  XCircle,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FadeIn, EASE_EDITORIAL } from '../components/MotionPrimitives';
import { OrderContext } from '../../context/OrderContext';

const STATUS_STEPS = ['Pending', 'Confirmed', 'Shipped', 'Delivered'];

const Purchases = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [expandedOrder, setExpandedOrder] = useState(null);
  const { orders, loading, getUserOrders } = useContext(OrderContext);

  useEffect(() => {
    getUserOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    return (orders || []).filter((order) => {
      const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        order._id?.toLowerCase().includes(q) ||
        order.buyer_name?.toLowerCase().includes(q) ||
        order.items?.some((item) => item.product_title?.toLowerCase().includes(q));
      return matchesStatus && matchesSearch;
    });
  }, [orders, searchTerm, statusFilter]);

  const totalSpent = (orders || []).reduce((s, o) => s + (Number(o.total_amount) || 0), 0);
  const totalItems = (orders || []).reduce((s, o) => s + (o.items?.length || 0), 0);

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusMeta = (status) => {
    switch (status) {
      case 'Pending':
        return { style: 'bg-amber-50 text-amber-800 border-amber-200', icon: Clock };
      case 'Confirmed':
        return { style: 'bg-sky-50 text-sky-800 border-sky-200', icon: CheckCircle2 };
      case 'Shipped':
        return { style: 'bg-purple-50 text-purple-800 border-purple-200', icon: Truck };
      case 'Delivered':
        return { style: 'bg-emerald-50 text-emerald-800 border-emerald-200', icon: CheckCircle2 };
      case 'Cancelled':
        return { style: 'bg-rose-50 text-rose-800 border-rose-200', icon: XCircle };
      default:
        return { style: 'bg-[#F2EFE8] text-[#5B6C64] border-[#E4DFD5]', icon: Package };
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D6848] mb-2">
                Order History
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F18]">
                Previous{' '}
                <span className="font-editorial italic font-normal text-[#0D6848]">purchases</span>
              </h1>
            </div>

            <Link
              to="/home"
              className="w-fit px-5 py-2.5 rounded-full bg-[#0B1F18] hover:bg-[#0D6848] text-white text-xs font-bold no-underline transition-colors"
            >
              Shop More Finds
            </Link>
          </div>
        </FadeIn>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="eco-card p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#EFECE5] text-[#0B1F18] flex items-center justify-center">
              <ShoppingBag size={20} />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#0B1F18] tabular-nums">{orders?.length || 0}</div>
              <div className="text-xs text-[#64756D]">Total Orders</div>
            </div>
          </div>
          <div className="eco-card p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#0D6848] flex items-center justify-center">
              <Leaf size={20} />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#0B1F18] tabular-nums">{totalItems}</div>
              <div className="text-xs text-[#64756D]">Pre-Loved Items Saved</div>
            </div>
          </div>
          <div className="eco-card p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-orange-50 text-[#C25537] flex items-center justify-center">
              <Package size={20} />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#0B1F18] tabular-nums">
                ₹{totalSpent.toLocaleString('en-IN')}
              </div>
              <div className="text-xs text-[#64756D]">Total Spent</div>
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C9992]" />
            <input
              placeholder="Search order ID or item..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="eco-input pl-10 py-2.5 rounded-full text-sm"
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {['All', 'Pending', 'Confirmed', 'Shipped', 'Delivered'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold shrink-0 transition-colors ${
                  statusFilter === st
                    ? 'bg-[#0B1F18] text-white'
                    : 'bg-white border border-[#E4DFD5] text-[#52635B] hover:text-[#0B1F18]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="h-44 rounded-[24px] skeleton" />
            ))}
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-white rounded-[28px] border border-dashed border-[#D3CBBF] p-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#F2EFE8] flex items-center justify-center mx-auto mb-4 text-[#8C9992]">
              <ShoppingBag size={30} />
            </div>
            <h3 className="text-xl font-extrabold text-[#0B1F18] mb-2">No orders yet</h3>
            <p className="text-sm text-[#64756D] max-w-sm mx-auto mb-6">
              When you purchase sustainable essentials, your orders and tracking timeline appear here.
            </p>
            <Link
              to="/home"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#0B1F18] hover:bg-[#0D6848] text-white text-sm font-bold no-underline transition-colors"
            >
              Browse Marketplace
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {filteredOrders.map((order) => {
              const meta = getStatusMeta(order.status);
              const StatusIcon = meta.icon;
              const isOpen = expandedOrder === order._id;
              const activeIdx = STATUS_STEPS.indexOf(order.status);

              return (
                <motion.div
                  key={order._id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                  className="eco-card overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                      <div>
                        <div className="font-mono text-xs font-semibold text-[#78877F] mb-1">
                          ORDER #{order._id?.slice(-8).toUpperCase()}
                        </div>
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#43554D]">
                            <Calendar size={14} className="text-[#0D6848]" />
                            {formatDate(order.order_date)}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${meta.style}`}
                          >
                            <StatusIcon size={12} />
                            {order.status}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-2xl font-extrabold text-[#0B1F18] tabular-nums">
                          ₹{Number(order.total_amount || 0).toLocaleString('en-IN')}
                        </div>
                        <div className="text-xs text-[#6B7A72]">
                          {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                        </div>
                      </div>
                    </div>

                    {/* Visual Timeline Stepper */}
                    {order.status !== 'Cancelled' && (
                      <div className="mb-5 px-2">
                        <div className="flex items-center justify-between">
                          {STATUS_STEPS.map((st, idx) => {
                            const done = idx <= activeIdx;
                            return (
                              <React.Fragment key={st}>
                                <div className="flex flex-col items-center gap-1">
                                  <div
                                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-colors ${
                                      done ? 'bg-[#108259] text-white' : 'bg-[#EFECE5] text-[#8C9992]'
                                    }`}
                                  >
                                    {done ? '✓' : idx + 1}
                                  </div>
                                  <span
                                    className={`text-[10px] font-bold hidden sm:inline ${
                                      done ? 'text-[#0B1F18]' : 'text-[#8C9992]'
                                    }`}
                                  >
                                    {st}
                                  </span>
                                </div>
                                {idx < STATUS_STEPS.length - 1 && (
                                  <div
                                    className={`flex-1 h-0.5 mx-2 rounded-full ${
                                      idx < activeIdx ? 'bg-[#108259]' : 'bg-[#EAE5DC]'
                                    }`}
                                  />
                                )}
                              </React.Fragment>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Line Items */}
                    <div className="space-y-2.5">
                      {order.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-4 bg-[#F7F5F0] border border-[#EAE5DC] p-3 rounded-2xl"
                        >
                          <div className="w-14 h-14 rounded-xl bg-white overflow-hidden shrink-0 flex items-center justify-center">
                            {item.image ? (
                              <img src={item.image} alt={item.product_title} className="w-full h-full object-cover" />
                            ) : (
                              <Package size={22} className="text-[#8C9992]" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-sm text-[#0B1F18] truncate">{item.product_title}</div>
                            <div className="text-xs text-[#6B7A72] mt-0.5 flex items-center gap-2">
                              <span className="capitalize">{String(item.category || '').replace(/_/g, ' ')}</span>
                              <span>•</span>
                              <span>Qty {item.quantity}</span>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="font-extrabold text-sm text-[#0B1F18] tabular-nums">
                              ₹{Number(item.price || 0).toLocaleString('en-IN')}
                            </div>
                            <div className="text-[11px] text-[#78877F]">by {item.seller_name || 'Seller'}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {order.address && (
                      <button
                        type="button"
                        onClick={() => setExpandedOrder(isOpen ? null : order._id)}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0D6848] hover:text-[#0B1F18] transition-colors"
                      >
                        <MapPin size={14} />
                        {isOpen ? 'Hide' : 'Show'} Delivery Address
                        <ChevronDown
                          size={14}
                          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                    )}
                  </div>

                  <AnimatePresence>
                    {isOpen && order.address && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-[#EAE5DC] bg-[#F7F5F0]"
                      >
                        <div className="p-5 flex items-start gap-3 text-sm text-[#43554D]">
                          <MapPin size={18} className="text-[#0D6848] shrink-0 mt-0.5" />
                          <div>
                            <div className="font-bold text-[#0B1F18] mb-0.5">Delivery Address</div>
                            <div>{order.address.street}</div>
                            <div>
                              {order.address.city}, {order.address.state} {order.address.postal_code}
                            </div>
                            <div>{order.address.country}</div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Purchases;

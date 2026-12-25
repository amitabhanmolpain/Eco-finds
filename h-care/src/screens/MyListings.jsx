import React, { useEffect, useState, useContext, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package,
  Plus,
  Tag,
  Trash2,
  Edit3,
  Search,
  CheckCircle2,
  TrendingUp,
  AlertTriangle,
  X,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FadeIn, EASE_EDITORIAL } from '../components/MotionPrimitives';
import { ProductContext } from '../../context/ProductContext';
import { getCategoryImage } from '../utils/categoryImages';

const MyListings = () => {
  const navigate = useNavigate();
  const { getUserProducts, deleteProduct, loading } = useContext(ProductContext);
  const [listings, setListings] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const fetchUserProducts = async () => {
    const products = await getUserProducts();
    setListings(Array.isArray(products) ? products : []);
  };

  useEffect(() => {
    fetchUserProducts();
  }, []);

  const confirmDelete = async () => {
    if (!confirmDeleteId) return;
    const success = await deleteProduct(confirmDeleteId);
    setConfirmDeleteId(null);
    if (success) await fetchUserProducts();
  };

  const filtered = useMemo(() => {
    return listings.filter((l) => {
      const matchStatus = statusFilter === 'All' || (l.status || 'Available') === statusFilter;
      const q = searchTerm.trim().toLowerCase();
      const matchSearch =
        !q ||
        (l.product_title || '').toLowerCase().includes(q) ||
        (l.category || '').toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [listings, statusFilter, searchTerm]);

  const availableCount = listings.filter((l) => (l.status || 'Available') === 'Available').length;
  const soldCount = listings.filter((l) => l.status === 'Sold').length;
  const potentialValue = listings
    .filter((l) => (l.status || 'Available') === 'Available')
    .reduce((s, l) => s + (Number(l.price) || 0), 0);

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D6848] mb-2">
                Seller Studio
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F18]">
                My{' '}
                <span className="font-editorial italic font-normal text-[#0D6848]">listings</span>
              </h1>
            </div>

            <Link
              to="/add-listing"
              className="btn-shimmer w-fit inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1F18] hover:bg-[#0D6848] text-white text-sm font-bold no-underline shadow-lg transition-colors"
            >
              <Plus size={17} />
              Add New Listing
            </Link>
          </div>
        </FadeIn>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="eco-card p-5 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#EFECE5] text-[#0B1F18] flex items-center justify-center">
              <Package size={20} />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#0B1F18] tabular-nums">{listings.length}</div>
              <div className="text-xs text-[#64756D]">Total Listings</div>
            </div>
          </div>
          <div className="eco-card p-5 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#0D6848] flex items-center justify-center">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#0B1F18] tabular-nums">{availableCount}</div>
              <div className="text-xs text-[#64756D]">Available</div>
            </div>
          </div>
          <div className="eco-card p-5 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-orange-50 text-[#C25537] flex items-center justify-center">
              <Tag size={20} />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#0B1F18] tabular-nums">{soldCount}</div>
              <div className="text-xs text-[#64756D]">Sold</div>
            </div>
          </div>
          <div className="eco-card p-5 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center">
              <TrendingUp size={20} />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#0B1F18] tabular-nums">
                ₹{potentialValue.toLocaleString('en-IN')}
              </div>
              <div className="text-xs text-[#64756D]">Active Value</div>
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C9992]" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search your listings..."
              className="eco-input pl-10 py-2.5 rounded-full text-sm"
            />
          </div>
          <div className="flex items-center gap-1.5">
            {['All', 'Available', 'Sold'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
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

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Add Card */}
          <Link
            to="/add-listing"
            className="group min-h-[340px] rounded-[24px] border-2 border-dashed border-[#CFC7B7] hover:border-[#108259] bg-white/60 hover:bg-[#EEFBF5]/70 p-8 flex flex-col items-center justify-center text-center no-underline transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#0B1F18] group-hover:bg-[#108259] text-white flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-90 shadow-md">
              <Plus size={28} />
            </div>
            <div className="text-lg font-extrabold text-[#0B1F18]">List Another Item</div>
            <p className="text-xs text-[#64756D] mt-1 max-w-[200px]">
              Zero listing fees. Reach thousands of campus buyers instantly.
            </p>
          </Link>

          {filtered.map((l) => (
            <motion.div
              key={l._id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              className="eco-card overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-[#F2EFE8] overflow-hidden">
                <img
                  src={l.image || getCategoryImage(l.category)}
                  alt={l.product_title}
                  className="w-full h-full object-cover"
                />
                <span
                  className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-bold backdrop-blur-md shadow-sm ${
                    (l.status || 'Available') === 'Available'
                      ? 'bg-[#0B1F18]/88 text-[#7CD8B1]'
                      : 'bg-rose-600 text-white'
                  }`}
                >
                  {l.status || 'Available'}
                </span>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#6B7A72] mb-1">
                  {l.category}
                </div>
                <h3 className="text-lg font-extrabold text-[#0B1F18] mb-2 truncate">{l.product_title}</h3>
                <div className="text-2xl font-extrabold text-[#0D6848] tabular-nums mb-5">
                  ₹{Number(l.price || 0).toLocaleString('en-IN')}
                </div>

                <div className="mt-auto grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => navigate(`/edit-listing/${l._id}`)}
                    disabled={loading}
                    className="py-2.5 rounded-full bg-[#F7F5F0] hover:bg-[#0B1F18] text-[#0B1F18] hover:text-white border border-[#DDD6C8] hover:border-[#0B1F18] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
                  >
                    <Edit3 size={14} />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(l._id)}
                    disabled={loading}
                    className="py-2.5 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {confirmDeleteId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setConfirmDeleteId(null)}
            className="fixed inset-0 z-50 bg-[#071A14]/55 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-white rounded-[26px] border border-[#E6E0D5] shadow-elevated p-6 text-center"
            >
              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className="absolute top-4 right-4 text-[#8C9992] hover:text-[#0B1F18]"
              >
                <X size={18} />
              </button>
              <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
                <AlertTriangle size={26} />
              </div>
              <h3 className="text-xl font-extrabold text-[#0B1F18] mb-2">Delete this listing?</h3>
              <p className="text-sm text-[#64756D] mb-6">
                This action cannot be undone. Your item will be removed from the marketplace immediately.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(null)}
                  className="py-3 rounded-full bg-[#F7F5F0] hover:bg-[#EFECE5] text-[#0B1F18] text-sm font-bold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={confirmDelete}
                  className="py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold shadow-md"
                >
                  Delete Item
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default MyListings;

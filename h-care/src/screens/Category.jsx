import React, { useState, useEffect, useContext, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Search, Package, SlidersHorizontal, Tag } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { StaggerContainer, StaggerItem, EASE_EDITORIAL } from '../components/MotionPrimitives';
import { ProductContext } from '../../context/ProductContext';
import productsData from '../constants/products';
import { getCategoryImage } from '../utils/categoryImages';
import { getProductKey } from '../utils/wishlist';

const Category = () => {
  const { name } = useParams();
  const decodedName = decodeURIComponent(name || '').replace(/_/g, ' ');
  const { getProductsByCategory } = useContext(ProductContext);
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState('');
  const [condition, setCondition] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchCategoryProducts = async () => {
      if (!name) return;
      setLoading(true);
      const target = decodeURIComponent(name).toLowerCase().replace(/\s+/g, '_');

      // Pull from API if available, and fall back / merge with curated local catalog
      let apiItems = [];
      try {
        const res = await getProductsByCategory(decodeURIComponent(name));
        if (Array.isArray(res)) apiItems = res;
      } catch {}

      const localItems = productsData.filter(
        (p) => String(p.category || '').toLowerCase().replace(/\s+/g, '_') === target
      );

      const merged = [...apiItems, ...localItems].filter(
        (p, idx, arr) => arr.findIndex((x) => getProductKey(x) === getProductKey(p)) === idx
      );

      if (active) {
        setItems(merged);
        setLoading(false);
      }
    };

    fetchCategoryProducts();
    return () => {
      active = false;
    };
  }, [name]);

  const filtered = useMemo(() => {
    let list = [...items];
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((p) =>
        (p.product_title || p.title || '').toLowerCase().includes(q)
      );
    }
    if (condition !== 'All') {
      list = list.filter((p) => (p.condition || 'Used') === condition);
    }
    if (sortBy === 'price_asc') list.sort((a, b) => (a.price || 0) - (b.price || 0));
    if (sortBy === 'price_desc') list.sort((a, b) => (b.price || 0) - (a.price || 0));
    return list;
  }, [items, query, condition, sortBy]);

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Editorial Category Hero Banner */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="relative rounded-[28px] overflow-hidden h-52 sm:h-64 mb-8 shadow-elevated border border-[#E4DFD5]"
        >
          <img
            src={getCategoryImage(decodedName)}
            alt={decodedName}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A14]/92 via-[#0B291F]/72 to-[#071A14]/25" />

          <div className="relative h-full p-7 sm:p-10 flex flex-col justify-between">
            <Link
              to="/home"
              className="w-fit inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-bold hover:bg-white/25 transition-colors no-underline"
            >
              <ArrowLeft size={14} />
              Back to Explore
            </Link>

            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#7CD8B1] mb-1.5">
                <Tag size={12} />
                Curated Collection
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white capitalize tracking-tight">
                {decodedName}{' '}
                <span className="font-editorial italic font-normal text-[#7CD8B1] text-[0.7em] ml-2">
                  ({filtered.length})
                </span>
              </h1>
            </div>
          </div>
        </motion.section>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C9992]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search in ${decodedName}...`}
              className="eco-input pl-10 py-2.5 rounded-full text-sm"
            />
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-white border border-[#DDD6C8] text-xs font-semibold text-[#2B3D35]">
              <SlidersHorizontal size={13} className="text-[#0D6848]" />
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="bg-transparent outline-none cursor-pointer"
              >
                <option value="All">All conditions</option>
                <option value="New">New</option>
                <option value="Like New">Like New</option>
                <option value="Used">Used</option>
              </select>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 rounded-full bg-white border border-[#DDD6C8] text-xs font-semibold text-[#2B3D35] outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-80 rounded-[22px] skeleton" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-[26px] border border-dashed border-[#D3CBBF] p-14 text-center">
            <Package className="mx-auto text-[#BFC7BE] mb-4" size={44} />
            <h3 className="text-xl font-extrabold text-[#0B1F18] mb-2">No items in this view</h3>
            <p className="text-sm text-[#64756D] mb-6">
              Try clearing your filter or be the first to list an item in {decodedName}.
            </p>
            <Link
              to="/add-listing"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1F18] text-white text-sm font-bold no-underline hover:bg-[#0D6848] transition-colors"
            >
              List an Item
            </Link>
          </div>
        ) : (
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" stagger={0.05}>
            {filtered.map((p) => (
              <StaggerItem key={getProductKey(p)}>
                <ProductCard product={p} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Category;

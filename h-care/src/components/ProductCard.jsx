import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Check, Flame, Sparkles, Tag, Leaf } from 'lucide-react';
import { getCategoryImage } from '../utils/categoryImages';
import { isInWishlist, toggleWishlist, getProductKey } from '../utils/wishlist';

const ProductCard = ({ product, onAddToCart, variant = 'default' }) => {
  const id = getProductKey(product);
  const title = product.product_title || product.title || 'Untitled Item';
  const categoryLabel = String(product.category || 'essentials').replace(/_/g, ' ');
  const price = Number(product.price) || 0;
  const retailEstimate = Math.round((price * 1.65) / 50) * 50;
  const co2Saved = Math.max(1.2, Math.round((price / 180) * 10) / 10);

  const [saved, setSaved] = useState(() => isInWishlist(product));
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    const sync = () => setSaved(isInWishlist(product));
    window.addEventListener('hc_wishlist_updated', sync);
    return () => window.removeEventListener('hc_wishlist_updated', sync);
  }, [id]);

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const nextState = toggleWishlist(product);
    setSaved(nextState);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product);
    } else {
      try {
        const raw = localStorage.getItem('hc_cart');
        const arr = raw ? JSON.parse(raw) : [];
        arr.push(product);
        localStorage.setItem('hc_cart', JSON.stringify(arr));
        window.dispatchEvent(new Event('hc_cart_updated'));
        window.dispatchEvent(
          new CustomEvent('hc_toast', {
            detail: { message: `${title} added to bag`, type: 'success' },
          })
        );
      } catch {}
    }
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const conditionStyles = {
    New: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
    'Like New': 'bg-teal-50 text-teal-800 border-teal-200/80',
    Used: 'bg-[#F5F1E8] text-[#5B5346] border-[#E4DDD0]',
    Refurbished: 'bg-amber-50 text-amber-800 border-amber-200/80',
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-white rounded-[22px] border border-[#E6E0D5] hover:border-[#CFC7B7] shadow-soft hover:shadow-elevated transition-shadow duration-300 overflow-hidden flex flex-col h-full"
    >
      <Link to={`/product/${id}`} className="block no-underline text-inherit flex-1 flex flex-col">
        {/* Image frame */}
        <div className={`relative ${variant === 'compact' ? 'aspect-[4/3]' : 'aspect-[4/3.6]'} bg-[#F2EFE8] overflow-hidden`}>
          <img
            src={product.image || getCategoryImage(product.category)}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />

          {/* Subtle bottom scrim on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#071A14]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

          {/* Top badges */}
          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 z-10">
            {product.trending && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide bg-[#0B1F18]/90 text-white backdrop-blur-md shadow-sm">
                <Flame size={11} className="text-amber-400" />
                HOT
              </span>
            )}
            {product.discounted && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide bg-[#D96B4C] text-white shadow-sm">
                <Tag size={11} />
                DEAL
              </span>
            )}
            {variant === 'featured' && !product.trending && !product.discounted && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide bg-white/92 text-[#0D6848] backdrop-blur-md shadow-sm">
                <Sparkles size={11} />
                PICK
              </span>
            )}
          </div>

          {/* Wishlist heart */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.82 }}
            onClick={handleSave}
            aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
            className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-200 shadow-sm ${
              saved
                ? 'bg-[#D96B4C] text-white'
                : 'bg-white/88 text-[#2B3D35] hover:bg-white hover:text-[#D96B4C]'
            }`}
          >
            <Heart size={16} className={saved ? 'fill-current' : ''} />
          </motion.button>

          {/* Quick Add floating slide-up bar */}
          <div className="absolute inset-x-3 bottom-3 z-10 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out">
            <button
              type="button"
              onClick={handleAdd}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold tracking-wide flex items-center justify-center gap-2 backdrop-blur-md shadow-lg transition-all duration-200 ${
                justAdded
                  ? 'bg-[#108259] text-white'
                  : 'bg-[#0B1F18]/92 text-white hover:bg-[#108259]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check size={14} strokeWidth={2.5} />
                  Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag size={14} />
                  Quick Add to Bag
                </>
              )}
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 flex flex-col flex-1">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B7A72] truncate">
              {categoryLabel}
            </span>
            <span
              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0 ${
                conditionStyles[product.condition] || conditionStyles.Used
              }`}
            >
              {product.condition || 'Used'}
            </span>
          </div>

          <h3 className="font-bold text-[15px] sm:text-base text-[#0B1F18] leading-snug mb-2 group-hover:text-[#0D6848] transition-colors line-clamp-1">
            {title}
          </h3>

          <div className="flex items-center gap-1.5 text-[11px] text-[#0D6848] font-medium mb-4">
            <Leaf size={12} className="shrink-0" />
            <span>Saves ~{co2Saved} kg CO₂</span>
          </div>

          <div className="mt-auto pt-3 border-t border-[#F0ECE3] flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-2">
              <span className="text-lg sm:text-xl font-extrabold text-[#0B1F18] tabular-nums">
                ₹{price.toLocaleString('en-IN')}
              </span>
              {retailEstimate > price && (
                <span className="text-xs text-[#9AA49E] line-through tabular-nums">
                  ₹{retailEstimate.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleAdd}
              aria-label={`Add ${title} to bag`}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 border shrink-0 ${
                justAdded
                  ? 'bg-[#108259] border-[#108259] text-white scale-105'
                  : 'bg-[#F7F5F0] border-[#E4DFD5] text-[#0B1F18] hover:bg-[#0B1F18] hover:border-[#0B1F18] hover:text-white'
              }`}
            >
              {justAdded ? <Check size={16} strokeWidth={2.5} /> : <ShoppingBag size={16} />}
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;

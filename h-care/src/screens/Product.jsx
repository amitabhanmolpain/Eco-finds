import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ShoppingBag,
  Tag,
  Sparkles,
  Heart,
  Leaf,
  ShieldCheck,
  Truck,
  Check,
  Droplets,
  User as UserIcon,
  ChevronRight,
  Package,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { FadeIn, StaggerContainer, StaggerItem, EASE_EDITORIAL } from '../components/MotionPrimitives';
import { ProductContext } from '../../context/ProductContext';
import productsData from '../constants/products';
import { getCategoryImage } from '../utils/categoryImages';
import { isInWishlist, toggleWishlist, getProductKey } from '../utils/wishlist';

function loadLocalListings() {
  try {
    return JSON.parse(localStorage.getItem('hc_listings') || '[]');
  } catch {
    return [];
  }
}

const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById, products: apiProducts, getAllProducts } = useContext(ProductContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchProduct = async () => {
      setLoading(true);
      // Try local catalog first for instant feel on sample ids like f1, s2, etc.
      const localPool = [...productsData, ...loadLocalListings()];
      const localMatch = localPool.find((p) => String(p._id || p.id) === String(id));
      if (localMatch && active) {
        setProduct(localMatch);
        setSaved(isInWishlist(localMatch));
        setLoading(false);
        return;
      }

      const data = await getProductById(id);
      if (!active) return;
      if (data) {
        setProduct(data);
        setSaved(isInWishlist(data));
      } else {
        setProduct(null);
      }
      setLoading(false);
    };

    fetchProduct();
    getAllProducts();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
        <Navbar />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 aspect-[4/3.5] rounded-[28px] skeleton" />
            <div className="lg:col-span-5 space-y-4">
              <div className="h-6 w-28 rounded-full skeleton" />
              <div className="h-10 w-3/4 rounded-xl skeleton" />
              <div className="h-12 w-36 rounded-xl skeleton" />
              <div className="h-32 w-full rounded-2xl skeleton" />
              <div className="h-14 w-full rounded-full skeleton" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="eco-card p-12 text-center max-w-md w-full">
            <div className="w-16 h-16 rounded-2xl bg-[#F2EFE8] flex items-center justify-center mx-auto mb-4 text-[#8C9992]">
              <Package size={30} />
            </div>
            <h1 className="text-2xl font-extrabold text-[#0B1F18] mb-2">Product not found</h1>
            <p className="text-sm text-[#64756D] mb-6">
              This item may have been sold or removed from the marketplace.
            </p>
            <Link
              to="/home"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1F18] text-white text-sm font-bold no-underline hover:bg-[#0D6848] transition-colors"
            >
              <ArrowLeft size={16} />
              Back to Marketplace
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const title = product.product_title || product.title || 'Untitled Item';
  const price = Number(product.price) || 0;
  const retailEstimate = Math.round((price * 1.65) / 50) * 50;
  const savingsPct = retailEstimate > price ? Math.round(((retailEstimate - price) / retailEstimate) * 100) : 0;
  const co2Saved = Math.max(1.5, Math.round((price / 180) * 10) / 10);
  const waterSaved = Math.max(85, Math.round(price * 0.45));
  const categoryLabel = String(product.category || 'essentials').replace(/_/g, ' ');

  const addToCart = () => {
    try {
      const raw = localStorage.getItem('hc_cart');
      const arr = raw ? JSON.parse(raw) : [];
      arr.push(product);
      localStorage.setItem('hc_cart', JSON.stringify(arr));
      window.dispatchEvent(new Event('hc_cart_updated'));
      window.dispatchEvent(
        new CustomEvent('hc_toast', { detail: { message: `${title} added to bag`, type: 'success' } })
      );
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1800);
    } catch {}
  };

  const handleBuyNow = () => {
    addToCart();
    navigate('/cart');
  };

  const handleToggleSave = () => {
    setSaved(toggleWishlist(product));
  };

  const combinedPool = [...(apiProducts || []), ...productsData];
  const currentKey = getProductKey(product);
  const related = combinedPool
    .filter((p) => {
      const pk = getProductKey(p);
      const pc = String(p.category || '').toLowerCase().replace(/\s+/g, '_');
      const tc = String(product.category || '').toLowerCase().replace(/\s+/g, '_');
      return pk !== currentKey && pc === tc;
    })
    .filter((p, idx, arr) => arr.findIndex((x) => getProductKey(x) === getProductKey(p)) === idx)
    .slice(0, 4);

  const specs = [
    { label: 'Brand', value: product.brand },
    { label: 'Model', value: product.model },
    { label: 'Year', value: product.year || product.year_of_manufacture },
    { label: 'Color', value: product.color },
    { label: 'Material', value: product.material },
    { label: 'Weight', value: product.weight ? `${product.weight} kg` : null },
    {
      label: 'Dimensions',
      value:
        product.dimensions && (product.dimensions.length || product.dimensions.width)
          ? `${product.dimensions.length} × ${product.dimensions.width} × ${product.dimensions.height} cm`
          : null,
    },
    {
      label: 'Original Packaging',
      value: product.original_packaging !== undefined ? (product.original_packaging ? 'Included' : 'Not included') : null,
    },
    {
      label: 'Manual Included',
      value: product.manual_included !== undefined ? (product.manual_included ? 'Yes' : 'No') : null,
    },
  ].filter((s) => s.value);

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#6B7A72]">
            <Link to="/home" className="hover:text-[#0D6848] no-underline text-inherit transition-colors">
              Home
            </Link>
            <ChevronRight size={13} />
            <Link
              to={`/category/${encodeURIComponent(categoryLabel)}`}
              className="hover:text-[#0D6848] no-underline text-inherit capitalize transition-colors"
            >
              {categoryLabel}
            </Link>
            <ChevronRight size={13} />
            <span className="text-[#0B1F18] truncate max-w-[180px] sm:max-w-xs">{title}</span>
          </div>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1F18] hover:text-[#0D6848] transition-colors"
          >
            <ArrowLeft size={14} />
            Back
          </button>
        </div>

        {/* Main 2-column product view */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="lg:col-span-7"
          >
            <div className="relative rounded-[30px] overflow-hidden bg-white border border-[#E6E0D5] shadow-elevated group aspect-[4/3.6]">
              <img
                src={product.image || getCategoryImage(product.category)}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Floating Badges */}
              <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2">
                <span className="px-3.5 py-1.5 rounded-full bg-[#0B1F18]/88 text-white text-xs font-bold backdrop-blur-md">
                  {product.condition || 'Used'}
                </span>
                {savingsPct > 0 && (
                  <span className="px-3.5 py-1.5 rounded-full bg-[#D96B4C] text-white text-xs font-bold shadow-sm">
                    Save {savingsPct}% vs Retail
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={handleToggleSave}
                aria-label="Toggle wishlist"
                className={`absolute top-5 right-5 w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-md shadow-md transition-all ${
                  saved ? 'bg-[#D96B4C] text-white' : 'bg-white/90 text-[#0B1F18] hover:text-[#D96B4C]'
                }`}
              >
                <Heart size={20} className={saved ? 'fill-current' : ''} />
              </button>
            </div>

            {/* Eco Impact Card beneath image */}
            <div className="mt-5 rounded-[24px] forest-mesh text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-soft">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-emerald-400/20 flex items-center justify-center shrink-0">
                  <Leaf size={22} className="text-[#7CD8B1]" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#7CD8B1]">
                    Circular Impact
                  </div>
                  <div className="text-sm font-semibold text-white/90">
                    Choosing pre-loved gives this item a second life.
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6 shrink-0">
                <div>
                  <div className="text-xl font-extrabold text-[#7CD8B1] tabular-nums">~{co2Saved} kg</div>
                  <div className="text-[11px] text-white/65">CO₂ prevented</div>
                </div>
                <div className="w-px h-8 bg-white/15" />
                <div className="flex items-center gap-2">
                  <Droplets size={16} className="text-sky-300" />
                  <div>
                    <div className="text-xl font-extrabold text-white tabular-nums">~{waterSaved} L</div>
                    <div className="text-[11px] text-white/65">Water saved</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Details & Purchase Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="bg-white rounded-[28px] border border-[#E6E0D5] shadow-elevated p-7 sm:p-8 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEFBF5] text-[#0D6848] border border-emerald-200/70 text-[11px] font-bold uppercase tracking-wider">
                    <Tag size={11} />
                    {categoryLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F5F0] text-[#5B6C64] border border-[#E4DFD5] text-[11px] font-bold">
                    <Sparkles size={11} />
                    {product.status || 'Available'}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F18] tracking-tight leading-tight">
                  {title}
                </h1>
              </div>

              <div className="pb-6 border-b border-[#F0ECE3] flex items-baseline gap-3">
                <span className="text-4xl font-extrabold text-[#0B1F18] tabular-nums">
                  ₹{price.toLocaleString('en-IN')}
                </span>
                {retailEstimate > price && (
                  <span className="text-base text-[#8C9992] line-through tabular-nums">
                    ₹{retailEstimate.toLocaleString('en-IN')}
                  </span>
                )}
                <span className="ml-auto text-xs font-bold text-[#0D6848] bg-[#EEFBF5] px-2.5 py-1 rounded-full">
                  +{Math.max(80, Math.round(price / 10))} Eco pts
                </span>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B7A72] mb-2">
                  About this find
                </h3>
                <p className="text-sm text-[#43554D] leading-relaxed">
                  {product.description ||
                    'Well-maintained, pre-loved essential vetted for student life. Clean, ready to use immediately, and available for quick campus pickup.'}
                </p>
                {product.working_condition_description && (
                  <p className="mt-2.5 text-xs text-[#0D6848] bg-[#EEFBF5] p-3 rounded-xl border border-emerald-200/60">
                    <strong>Condition note:</strong> {product.working_condition_description}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-1">
                <button
                  type="button"
                  onClick={addToCart}
                  className={`btn-shimmer w-full py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all duration-300 ${
                    justAdded
                      ? 'bg-[#108259] text-white'
                      : 'bg-[#0B1F18] hover:bg-[#0D6848] text-white'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check size={18} strokeWidth={2.5} />
                      Added to Your Bag
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={18} />
                      Add to Bag
                    </>
                  )}
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="py-3.5 rounded-full bg-[#EEFBF5] hover:bg-[#D6F5E6] text-[#0D6848] border border-emerald-200 font-bold text-sm transition-colors"
                  >
                    Buy Now
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleSave}
                    className={`py-3.5 rounded-full font-bold text-sm border flex items-center justify-center gap-2 transition-colors ${
                      saved
                        ? 'bg-[#D96B4C] border-[#D96B4C] text-white'
                        : 'bg-white border-[#DDD6C8] text-[#0B1F18] hover:border-[#D96B4C]/50 hover:text-[#D96B4C]'
                    }`}
                  >
                    <Heart size={15} className={saved ? 'fill-current' : ''} />
                    {saved ? 'Saved' : 'Save Item'}
                  </button>
                </div>
              </div>

              {/* Specs Grid */}
              {specs.length > 0 && (
                <div className="pt-5 border-t border-[#F0ECE3]">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B7A72] mb-3">
                    Specifications
                  </h3>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                    {specs.map((s) => (
                      <div key={s.label} className="bg-[#F7F5F0] rounded-xl px-3 py-2">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#78877F]">
                          {s.label}
                        </div>
                        <div className="font-semibold text-[#0B1F18] mt-0.5 truncate">{s.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Trust Badges */}
              <div className="pt-5 border-t border-[#F0ECE3] space-y-2.5 text-xs font-medium text-[#43554D]">
                <div className="flex items-center gap-2.5">
                  <Truck size={15} className="text-[#0D6848] shrink-0" />
                  <span>Free campus pickup &amp; flexible handoff</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <UserIcon size={15} className="text-[#0D6848] shrink-0" />
                  <span>Listed by {product.seller_name || 'Verified Student Seller'}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck size={15} className="text-[#0D6848] shrink-0" />
                  <span>Transparent student-first marketplace guarantee</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-20">
            <FadeIn>
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D6848] mb-2">
                    Keep Exploring
                  </div>
                  <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1F18]">
                    You might also{' '}
                    <span className="font-editorial italic font-normal text-[#0D6848]">like</span>
                  </h2>
                </div>
                <Link
                  to={`/category/${encodeURIComponent(categoryLabel)}`}
                  className="text-sm font-bold text-[#0B1F18] hover:text-[#0D6848] no-underline"
                >
                  More in {categoryLabel} →
                </Link>
              </div>
            </FadeIn>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" stagger={0.07}>
              {related.map((p) => (
                <StaggerItem key={getProductKey(p)}>
                  <ProductCard product={p} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Product;

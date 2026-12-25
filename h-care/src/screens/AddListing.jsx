import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Package,
  Link2,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Leaf,
  Loader2,
  Eye,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FadeIn } from '../components/MotionPrimitives';
import { ProductContext } from '../../context/ProductContext';
import { getCategoryImage } from '../utils/categoryImages';

const AddListing = () => {
  const navigate = useNavigate();
  const { createProduct, loading } = useContext(ProductContext);

  const [imageUrl, setImageUrl] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Furniture');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [condition, setCondition] = useState('Used');
  const [year, setYear] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [lengthVal, setLengthVal] = useState('');
  const [widthVal, setWidthVal] = useState('');
  const [heightVal, setHeightVal] = useState('');
  const [weight, setWeight] = useState('');
  const [material, setMaterial] = useState('');
  const [color, setColor] = useState('');
  const [originalPackaging, setOriginalPackaging] = useState(false);
  const [manualIncluded, setManualIncluded] = useState(false);
  const [workingConditionDesc, setWorkingConditionDesc] = useState('');
  const [status, setStatus] = useState('Available');

  const normalizeCategory = (value) => {
    const map = {
      furniture: 'Furniture',
      clothes: 'Clothes',
      electronics: 'Electronics',
      beddings: 'Beddings',
      wearables: 'Wearables',
      home_decor: 'Home Decor',
      study_material: 'Study Material',
      kitchen_appliances: 'Kitchen Appliances',
    };
    return map[value] || value;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !price) {
      window.dispatchEvent(
        new CustomEvent('hc_toast', { detail: { message: 'Please provide title and price', type: 'error' } })
      );
      return;
    }

    const productData = {
      product_title: title,
      category: normalizeCategory(category),
      description,
      price: Number(price),
      quantity: Number(quantity || 1),
      condition,
      year_of_manufacture: year || '2024',
      brand: brand || '',
      model: model || '',
      dimensions: {
        length: lengthVal ? Number(lengthVal) : 0,
        width: widthVal ? Number(widthVal) : 0,
        height: heightVal ? Number(heightVal) : 0,
      },
      weight: weight ? Number(weight) : 0,
      material: material || '',
      color: color || '',
      original_packaging: !!originalPackaging,
      manual_included: !!manualIncluded,
      working_condition_description: workingConditionDesc || '',
      status,
      image: imageUrl.trim(),
    };

    const result = await createProduct(productData);
    if (result) {
      window.dispatchEvent(
        new CustomEvent('hc_toast', { detail: { message: 'Product listed successfully!', type: 'success' } })
      );
      navigate('/my-listings');
    }
  };

  const previewImage = imageUrl.trim() || getCategoryImage(normalizeCategory(category));
  const numericPrice = Number(price) || 0;

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D6848] hover:text-[#0B1F18] mb-2"
              >
                <ArrowLeft size={14} />
                Back
              </button>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F18]">
                List a new{' '}
                <span className="font-editorial italic font-normal text-[#0D6848]">find</span>
              </h1>
              <p className="text-sm text-[#5A6B63] mt-1">
                Zero listing fees — preview how your product looks to buyers in real time.
              </p>
            </div>
          </div>
        </FadeIn>

        <form onSubmit={submit} className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Sections */}
          <div className="lg:col-span-8 space-y-6">
            {/* Section 1: Essentials */}
            <div className="eco-card p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5 pb-4 border-b border-[#F0ECE3]">
                <span className="w-7 h-7 rounded-full bg-[#0B1F18] text-white text-xs font-bold flex items-center justify-center">1</span>
                <h2 className="text-lg font-extrabold text-[#0B1F18]">Basic Information</h2>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">
                  Product Title *
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="eco-input"
                  placeholder="e.g., IKEA Compact Study Desk — Oak Finish"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">
                    Category *
                  </label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="eco-input">
                    <option value="Furniture">Furniture</option>
                    <option value="Clothes">Clothes</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Beddings">Beddings</option>
                    <option value="Wearables">Wearables</option>
                    <option value="Home Decor">Home Decor</option>
                    <option value="Study Material">Study Material</option>
                    <option value="Kitchen Appliances">Kitchen Appliances</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">
                    Price (₹) *
                  </label>
                  <input
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    type="number"
                    min="1"
                    className="eco-input tabular-nums"
                    placeholder="1200"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5 flex items-center gap-1.5">
                  <Link2 size={13} />
                  Product Image URL
                </label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://images.pexels.com/..."
                  className="eco-input"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="eco-input min-h-[110px] resize-y"
                  placeholder="Share why you loved it, how long it was used, and pickup details..."
                />
              </div>
            </div>

            {/* Section 2: Condition & Specs */}
            <div className="eco-card p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5 pb-4 border-b border-[#F0ECE3]">
                <span className="w-7 h-7 rounded-full bg-[#0B1F18] text-white text-xs font-bold flex items-center justify-center">2</span>
                <h2 className="text-lg font-extrabold text-[#0B1F18]">Condition &amp; Details</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">Condition</label>
                  <select value={condition} onChange={(e) => setCondition(e.target.value)} className="eco-input">
                    <option>New</option>
                    <option>Like New</option>
                    <option>Used</option>
                    <option>Refurbished</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">Quantity</label>
                  <input value={quantity} onChange={(e) => setQuantity(e.target.value)} type="number" min={1} className="eco-input" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">Year</label>
                  <input value={year} onChange={(e) => setYear(e.target.value)} type="number" min={1900} max={2099} placeholder="2024" className="eco-input" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">Brand</label>
                  <input value={brand} onChange={(e) => setBrand(e.target.value)} className="eco-input" placeholder="e.g., IKEA, Apple" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">Model</label>
                  <input value={model} onChange={(e) => setModel(e.target.value)} className="eco-input" placeholder="Optional" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">Weight (kg)</label>
                  <input value={weight} onChange={(e) => setWeight(e.target.value)} className="eco-input" placeholder="0.0" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">Dimensions (cm)</label>
                  <div className="grid grid-cols-3 gap-2">
                    <input placeholder="L" value={lengthVal} onChange={(e) => setLengthVal(e.target.value)} className="eco-input px-3 text-center text-xs" />
                    <input placeholder="W" value={widthVal} onChange={(e) => setWidthVal(e.target.value)} className="eco-input px-3 text-center text-xs" />
                    <input placeholder="H" value={heightVal} onChange={(e) => setHeightVal(e.target.value)} className="eco-input px-3 text-center text-xs" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">Material</label>
                  <input value={material} onChange={(e) => setMaterial(e.target.value)} className="eco-input" placeholder="Wood, Cotton..." />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">Color</label>
                  <input value={color} onChange={(e) => setColor(e.target.value)} className="eco-input" placeholder="Oak, Charcoal..." />
                </div>
              </div>

              <div className="flex flex-wrap gap-6 pt-1">
                <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm font-medium text-[#2B3D35]">
                  <input
                    type="checkbox"
                    checked={originalPackaging}
                    onChange={(e) => setOriginalPackaging(e.target.checked)}
                    className="w-4 h-4 accent-[#108259] rounded"
                  />
                  Original Packaging Included
                </label>
                <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm font-medium text-[#2B3D35]">
                  <input
                    type="checkbox"
                    checked={manualIncluded}
                    onChange={(e) => setManualIncluded(e.target.checked)}
                    className="w-4 h-4 accent-[#108259] rounded"
                  />
                  Manual / Accessories Included
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">
                  Working Condition Notes
                </label>
                <textarea
                  value={workingConditionDesc}
                  onChange={(e) => setWorkingConditionDesc(e.target.value)}
                  className="eco-input min-h-[85px]"
                  placeholder="Mention any minor scratches or quirks honestly..."
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="w-full sm:w-48">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3E5048] mb-1.5">Status</label>
                  <select value={status} onChange={(e) => setStatus(e.target.value)} className="eco-input">
                    <option>Available</option>
                    <option>Sold</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-shimmer px-8 py-3.5 rounded-full bg-[#0B1F18] hover:bg-[#0D6848] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Publishing…
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={17} />
                      Publish Listing
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Sticky Live Preview */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0D6848] px-1">
              <Eye size={14} />
              Live Buyer Preview
            </div>

            <div className="bg-white rounded-[24px] border border-[#E6E0D5] shadow-elevated overflow-hidden">
              <div className="relative aspect-[4/3.4] bg-[#F2EFE8]">
                <img
                  src={previewImage}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0B1F18]/88 text-white text-[10px] font-bold backdrop-blur-md">
                  {status}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7A72]">
                    {normalizeCategory(category)}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EEFBF5] text-[#0D6848]">
                    {condition}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-[#0B1F18] mb-2 truncate">
                  {title.trim() || 'Your Product Title'}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-[#0D6848] font-medium mb-4">
                  <Leaf size={12} />
                  <span>Saves ~{Math.max(1.2, Math.round((numericPrice / 180) * 10) / 10)} kg CO₂</span>
                </div>
                <div className="pt-3 border-t border-[#F0ECE3] flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-[#0B1F18] tabular-nums">
                    ₹{numericPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="px-4 py-1.5 rounded-full bg-[#0B1F18] text-white text-xs font-bold">
                    Add to Bag
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-[20px] forest-mesh text-white p-5 flex items-start gap-3">
              <Sparkles size={18} className="text-[#7CD8B1] shrink-0 mt-0.5" />
              <p className="text-xs text-white/80 leading-relaxed">
                <strong className="text-white">Pro tip:</strong> Listings with clear photos and honest condition notes sell up to 3× faster on campus.
              </p>
            </div>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
};

export default AddListing;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, ShieldCheck, Truck, Sparkles, Instagram, Twitter, Globe } from 'lucide-react';
import { BrandLogo } from './MotionPrimitives';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    window.dispatchEvent(
      new CustomEvent('hc_toast', {
        detail: { message: 'Subscribed to weekly curated drops!', type: 'success' },
      })
    );
    setEmail('');
  };

  return (
    <footer className="relative bg-[#071A14] text-white overflow-hidden mt-20">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-40 right-0 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 w-[420px] h-[420px] rounded-full bg-teal-400/10 blur-[110px]" />

      {/* Top trust strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-400/20 flex items-center justify-center shrink-0">
              <Leaf size={20} className="text-[#42BE8C]" />
            </div>
            <div>
              <div className="font-bold text-sm text-white">Verified Circular Impact</div>
              <div className="text-xs text-white/60">Every item saves resources & reduces waste</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-400/20 flex items-center justify-center shrink-0">
              <Truck size={20} className="text-[#42BE8C]" />
            </div>
            <div>
              <div className="font-bold text-sm text-white">Free Campus Pickup</div>
              <div className="text-xs text-white/60">Meet verified sellers right on campus</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-400/20 flex items-center justify-center shrink-0">
              <ShieldCheck size={20} className="text-[#42BE8C]" />
            </div>
            <div>
              <div className="font-bold text-sm text-white">Student-First Pricing</div>
              <div className="text-xs text-white/60">Up to 70% off retail on quality essentials</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-5">
          <BrandLogo dark size="lg" />
          <p className="text-sm text-white/65 leading-relaxed max-w-xs">
            A curated second-hand marketplace crafted for students and conscious shoppers. Give quality furniture, books, fashion, and tech a meaningful second chapter.
          </p>
          <div className="flex items-center gap-2.5 pt-1">
            {[Instagram, Twitter, Globe].map((Icon, i) => (
              <a
                key={i}
                href="#top"
                onClick={(e) => e.preventDefault()}
                aria-label="Social link"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-400/40 flex items-center justify-center text-white/75 hover:text-[#7CD8B1] transition-all"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300/90">Shop</h4>
          <ul className="space-y-2.5 text-sm text-white/65">
            <li><Link to="/category/Furniture" className="hover:text-white transition-colors no-underline text-inherit">Furniture</Link></li>
            <li><Link to="/category/Electronics" className="hover:text-white transition-colors no-underline text-inherit">Electronics</Link></li>
            <li><Link to="/category/Clothes" className="hover:text-white transition-colors no-underline text-inherit">Clothes</Link></li>
            <li><Link to="/category/Study%20Material" className="hover:text-white transition-colors no-underline text-inherit">Study Material</Link></li>
            <li><Link to="/category/Kitchen%20Appliances" className="hover:text-white transition-colors no-underline text-inherit">Kitchen</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300/90">Account</h4>
          <ul className="space-y-2.5 text-sm text-white/65">
            <li><Link to="/profile" className="hover:text-white transition-colors no-underline text-inherit">My Profile</Link></li>
            <li><Link to="/add-listing" className="hover:text-white transition-colors no-underline text-inherit">Sell an Item</Link></li>
            <li><Link to="/my-listings" className="hover:text-white transition-colors no-underline text-inherit">My Listings</Link></li>
            <li><Link to="/purchases" className="hover:text-white transition-colors no-underline text-inherit">Order History</Link></li>
            <li><Link to="/cart" className="hover:text-white transition-colors no-underline text-inherit">Shopping Bag</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#7CD8B1]">
            <Sparkles size={13} />
            Weekly Drop Alerts
          </div>
          <p className="text-sm text-white/65 leading-relaxed">
            Get first dibs on curated move-out bundles, laptops, and dorm furniture before they sell out.
          </p>
          <form onSubmit={handleSubscribe} className="flex items-center gap-2 p-1.5 rounded-full bg-white/8 border border-white/15 focus-within:border-emerald-400/60 transition-colors">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@campus.edu"
              className="flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder-white/45 focus:outline-none min-w-0"
              required
            />
            <button
              type="submit"
              className="btn-shimmer shrink-0 px-5 py-2.5 rounded-full bg-[#1CA26F] hover:bg-[#42BE8C] text-[#071A14] font-bold text-xs tracking-wide flex items-center gap-1.5 transition-colors"
            >
              Join
              <ArrowRight size={14} />
            </button>
          </form>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>© {new Date().getFullYear()} EcoFinds. Built for a sustainable campus future.</div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-[#7CD8B1] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#42BE8C] animate-pulse" />
            12,480+ kg CO₂ diverted this year
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

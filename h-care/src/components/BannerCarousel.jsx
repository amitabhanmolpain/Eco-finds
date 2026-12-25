import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';

const slides = [
  {
    id: 1,
    eyebrow: 'Seasonal Edit • Up to 50% Off',
    title: 'Pre-loved jackets,',
    titleAccent: 'ready for winter.',
    subtitle: 'Curated puffers, denim layers, and wool coats vetted for warmth and quality.',
    cta: 'Shop Clothes',
    to: '/category/Clothes',
    image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=1400',
    accent: 'from-[#071A14]/92 via-[#0B291F]/72 to-[#071A14]/25',
  },
  {
    id: 2,
    eyebrow: 'Move-Out Season • Zero Fees',
    title: 'Clear your desk,',
    titleAccent: 'fund your semester.',
    subtitle: 'List furniture, monitors, and decor in under 2 minutes — reach thousands of local students.',
    cta: 'Start Selling',
    to: '/add-listing',
    image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1400',
    accent: 'from-[#1B1813]/92 via-[#232018]/70 to-[#1B1813]/25',
  },
  {
    id: 3,
    eyebrow: 'Academic Essentials',
    title: 'Study bundles at',
    titleAccent: 'student prices.',
    subtitle: 'Textbooks, exam papers, lab coats, and handwritten notes passed down from top scorers.',
    cta: 'Browse Study Material',
    to: '/category/Study%20Material',
    image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=1400',
    accent: 'from-[#0A1F24]/92 via-[#0D2B21]/72 to-[#0A1F24]/25',
  },
];

const BannerCarousel = ({ interval = 5200 }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, interval);
    return () => clearInterval(t);
  }, [interval, paused]);

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);
  const slide = slides[index];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full h-[320px] sm:h-[360px] md:h-[400px] rounded-[28px] overflow-hidden shadow-elevated border border-[#E4DFD5] bg-[#0B1F18] group"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.accent}`} />

          <div className="relative h-full max-w-7xl mx-auto px-8 sm:px-14 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="max-w-xl"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[#B0EAD0] text-xs font-bold tracking-wide mb-5">
                <Sparkles size={13} />
                {slide.eyebrow}
              </div>
              <h3 className="text-3xl sm:text-5xl font-extrabold text-white leading-[1.05] tracking-tight mb-4">
                {slide.title}{' '}
                <span className="font-editorial italic font-normal text-[#7CD8B1]">
                  {slide.titleAccent}
                </span>
              </h3>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-7 max-w-md">
                {slide.subtitle}
              </p>
              <Link
                to={slide.to}
                className="btn-shimmer inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#0B1F18] hover:bg-[#D6F5E6] font-bold text-sm transition-colors no-underline shadow-lg"
              >
                {slide.cta}
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Prev / Next */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#0B1F18] backdrop-blur-md border border-white/25 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#0B1F18] backdrop-blur-md border border-white/25 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
      >
        <ChevronRight size={20} />
      </button>

      {/* Progress indicators */}
      <div className="absolute bottom-5 left-8 sm:left-14 flex items-center gap-2.5">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="relative h-1.5 w-10 sm:w-14 rounded-full bg-white/25 overflow-hidden"
          >
            {i === index && (
              <motion.span
                key={`bar-${index}-${paused}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: paused ? 0.5 : 1 }}
                transition={{ duration: interval / 1000, ease: 'linear' }}
                className="absolute inset-0 origin-left bg-[#7CD8B1] rounded-full"
              />
            )}
          </button>
        ))}
      </div>

      {/* Slide counter */}
      <div className="hidden sm:block absolute bottom-5 right-8 font-mono text-xs text-white/70 tracking-widest">
        0{index + 1} / 0{slides.length}
      </div>
    </div>
  );
};

export default BannerCarousel;

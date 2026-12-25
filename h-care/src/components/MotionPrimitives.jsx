import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export const FadeIn = ({
  children,
  delay = 0,
  duration = 0.65,
  y = 22,
  x = 0,
  className = '',
  once = true,
}) => (
  <motion.div
    initial={{ opacity: 0, y, x }}
    whileInView={{ opacity: 1, y: 0, x: 0 }}
    viewport={{ once, amount: 'some' }}
    transition={{ duration, delay, ease: EASE_EDITORIAL }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerContainer = ({
  children,
  className = '',
  stagger = 0.06,
  delay = 0.05,
  once = true,
}) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once, amount: 'some' }}
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: stagger,
          delayChildren: delay,
        },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className = '', y = 20 }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y, scale: 0.98 },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.55, ease: EASE_EDITORIAL },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const AnimatedCounter = ({ value, prefix = '', suffix = '', duration = 1.4, className = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const numeric = Number(value) || 0;
    let start = 0;
    const startTime = performance.now();
    const totalMs = duration * 1000;

    let rafId;
    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / totalMs, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.round(start + (numeric - start) * eased);
      setDisplay(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {display.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
};

export const ScrollProgressBar = ({ className = '' }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className={`origin-left h-[2px] bg-gradient-to-r from-[#0D6848] via-[#1CA26F] to-[#42BE8C] ${className}`}
    />
  );
};

export const PageTransition = ({ children, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
    className={className}
  >
    {children}
  </motion.div>
);

export const BrandLogo = ({ size = 'md', dark = false }) => {
  const dim = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  return (
    <div className="inline-flex items-center gap-2.5 group select-none">
      <div
        className={`${dim} rounded-xl bg-gradient-to-br from-[#0D6848] via-[#108259] to-[#1CA26F] flex items-center justify-center shadow-md shadow-emerald-900/15 group-hover:shadow-lg group-hover:shadow-emerald-900/25 transition-all duration-300 group-hover:-rotate-3`}
      >
        <svg viewBox="0 0 24 24" className="w-[56%] h-[56%] text-white" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`${textSize} font-extrabold tracking-tight ${dark ? 'text-white' : 'text-[#0B1F18]'}`}>
          Eco<span className="font-editorial italic font-normal text-[#108259] text-[1.18em]">Finds</span>
        </span>
      </div>
    </div>
  );
};

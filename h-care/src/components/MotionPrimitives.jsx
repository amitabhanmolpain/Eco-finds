import React from 'react';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

// Lightweight pass-through wrappers — zero scroll-observer jank, instant crisp rendering
export const FadeIn = ({ children, className = '' }) => (
  <div className={className}>{children}</div>
);

export const StaggerContainer = ({ children, className = '' }) => (
  <div className={className}>{children}</div>
);

export const StaggerItem = ({ children, className = '' }) => (
  <div className={className}>{children}</div>
);

export const AnimatedCounter = ({ value, prefix = '', suffix = '', className = '' }) => (
  <span className={`tabular-nums ${className}`}>
    {prefix}
    {(Number(value) || 0).toLocaleString('en-IN')}
    {suffix}
  </span>
);

export const ScrollProgressBar = () => null;

export const PageTransition = ({ children, className = '' }) => (
  <div className={className}>{children}</div>
);

export const BrandLogo = ({ size = 'md', dark = false }) => {
  const dim = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  return (
    <div className="inline-flex items-center gap-2.5 group select-none">
      <div
        className={`${dim} rounded-xl bg-gradient-to-br from-[#0D6848] via-[#108259] to-[#1CA26F] flex items-center justify-center shadow-sm transition-transform duration-150 group-hover:scale-105`}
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

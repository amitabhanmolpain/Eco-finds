import React from 'react';
import '../src/index.css';

export const metadata = {
  title: 'EcoFinds — Curated Second-Hand Campus Marketplace',
  description: 'Discover affordable, sustainable pre-loved furniture, electronics, books, and essentials curated for students and conscious shoppers.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F7F5F0] text-[#0B1F18] antialiased selection:bg-emerald-200 selection:text-[#0B1F18]">
        {children}
      </body>
    </html>
  );
}

import React from 'react';
import '../src/index.css';

export const metadata = {
  title: 'EcoFinds',
  description: 'EcoFinds marketplace',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

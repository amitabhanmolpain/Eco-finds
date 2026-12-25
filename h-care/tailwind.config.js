/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./src/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./context/**/*.{js,jsx}",
    "./utils/**/*.{js,jsx}",
    "./constants/**/*.{js,jsx}",
  ],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#0B1F18",
        secondary: "#10B981",
        cream: "#F7F5F0",
        sand: "#EFECE5",
        stoneLine: "#E4DFD5",
        forest: {
          50: "#EEFBF5",
          100: "#D6F5E6",
          200: "#B0EAD0",
          300: "#7CD8B1",
          400: "#42BE8C",
          500: "#1CA26F",
          600: "#108259",
          700: "#0D6848",
          800: "#0C523A",
          900: "#0B291F",
          950: "#071A14",
        },
        terracotta: {
          400: "#E88B6E",
          500: "#D96B4C",
          600: "#C25537",
        },
        dimWhite: "rgba(255, 255, 255, 0.72)",
        dimBlue: "rgba(16, 185, 129, 0.1)",
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        serif: ["'Instrument Serif'", "Georgia", "serif"],
        mono: ["'JetBrains Mono'", "monospace"],
        poppins: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(11, 31, 24, 0.05), 0 2px 6px -1px rgba(11, 31, 24, 0.03)",
        elevated: "0 20px 50px -15px rgba(11, 31, 24, 0.14), 0 4px 14px -2px rgba(11, 31, 24, 0.06)",
        glow: "0 0 40px -10px rgba(28, 162, 111, 0.35)",
      },
      animation: {
        borderSpin: "borderSpin 8s linear infinite",
        shimmer: "shimmer 2.2s linear infinite",
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 7s ease-in-out 1.5s infinite",
        marquee: "marquee-x 32s linear infinite",
        "pulse-slow": "pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "blob": "blob 12s infinite",
      },
      keyframes: {
        borderSpin: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          from: { backgroundPosition: "-200% 0" },
          to: { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "marquee-x": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(24px, -18px) scale(1.06)" },
          "66%": { transform: "translate(-18px, 16px) scale(0.96)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        },
      },
      backgroundSize: {
        "gradient-animation": "200% 200%",
      },
    },
    screens: {
      xs: "480px",
      ss: "620px",
      sm: "768px",
      md: "1060px",
      lg: "1200px",
      xl: "1700px",
    },
  },
  plugins: [],
};

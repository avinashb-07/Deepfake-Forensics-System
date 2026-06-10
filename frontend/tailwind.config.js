/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#38BDF8", // sky-400
          50: "#F0F9FF",
          100: "#E0F2FE",
          200: "#BAE6FD",
          300: "#7DD3FC",
          400: "#38BDF8",
          500: "#0EA5E9",
          600: "#0284C7",
          700: "#0369A1",
          800: "#075985",
          900: "#0C4A6E",
        },
        success: {
          DEFAULT: "#22C55E",
          700: "#15803D",
        },
        danger: {
          DEFAULT: "#EF4444",
          700: "#B91C1C",
        },
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.35)",
        ring: "0 0 0 1px rgba(56,189,248,0.18)",
      },
    },
  },
  plugins: [],
};

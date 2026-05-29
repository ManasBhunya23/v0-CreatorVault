/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: "#7c3aed",
          violet: "#6d28d9",
          pink: "#ec4899",
          dark: "#0a0a0f",
          card: "#111118",
          border: "#1e1e2e",
          muted: "#6b7280",
          light: "#e5e7eb",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Syne", "sans-serif"],
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #7c3aed, #ec4899)",
        "gradient-dark": "linear-gradient(180deg, #0a0a0f 0%, #111118 100%)",
      },
    },
  },
  plugins: [],
};
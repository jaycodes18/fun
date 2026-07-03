/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#070B14",
          deep: "#0B1220",
        },
        primary: {
          DEFAULT: "#1F5FD1",
          glow: "#4D8DFF",
        },
        accent: {
          DEFAULT: "#E03131",
          glow: "#FF4D4D",
        },
        ink: {
          DEFAULT: "#FFFFFF",
          muted: "#AEB8CC",
          faint: "#6B7488",
        },
        glass: {
          DEFAULT: "rgba(255,255,255,0.04)",
          strong: "rgba(255,255,255,0.06)",
          border: "rgba(255,255,255,0.08)",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      borderRadius: {
        xl2: "16px",
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(77,141,255,0.45)",
        "glow-strong": "0 0 60px -6px rgba(77,141,255,0.6)",
        "glow-red": "0 0 44px -8px rgba(255,77,77,0.5)",
        card: "0 24px 60px -30px rgba(0,0,0,0.8)",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
        "premium-in": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      keyframes: {
        "pulse-node": {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.25)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        "pulse-node": "pulse-node 2.4s var(--ease-premium, ease-in-out) infinite",
        shimmer: "shimmer 3s linear infinite",
        float: "float 6s ease-in-out infinite",
        "gradient-x": "gradient-x 8s ease infinite",
      },
    },
  },
  plugins: [],
};

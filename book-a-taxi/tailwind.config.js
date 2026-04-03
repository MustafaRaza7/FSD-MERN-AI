/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        cab: {
          yellow: "#F5C518",
          "yellow-dark": "#D4A800",
          "yellow-light": "#FFF3A3",
          black: "#0A0A0A",
          "grey-100": "#1A1A1A",
          "grey-200": "#2A2A2A",
          "grey-300": "#3D3D3D",
          "grey-500": "#6B6B6B",
          "grey-700": "#9E9E9E",
          cream: "#F5F2EB",
          red: "#E63946",
          green: "#2D9E55",
        },
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-up-1": "fadeUp 0.6s 0.1s ease forwards",
        "fade-up-2": "fadeUp 0.6s 0.2s ease forwards",
        "fade-up-3": "fadeUp 0.6s 0.3s ease forwards",
        "fade-up-4": "fadeUp 0.6s 0.4s ease forwards",
        bounce2: "bounce2 0.6s ease",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        bounce2: {
          "0%": { transform: "scale(0)" },
          "60%": { transform: "scale(1.2)" },
          "100%": { transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};

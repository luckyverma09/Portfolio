/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#0a0a0f",
        secondary: "#a8b2c1",
        tertiary: "#17171f",
        accent: "#7c3aed",
        "accent-dark": "#6d2ed1",
        "dark-bg": "#0f0f1a",
        "card-bg": "#12121d",
        "border-color": "#2a2a3d",
        "black-100": "#0f0f1a",
        "black-200": "#0a0a15",
        "white-100": "#e6e6e6",
      },
      boxShadow: {
        card: "0px 35px 120px -15px rgba(0, 0, 0, 0.5)",
        "card-dark": "0px 35px 120px -15px rgba(20, 20, 35, 0.5)",
      },
      fontFamily: {
        poppins: ["Inter", "Poppins", "sans-serif"],
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
        "gradient-primary": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        "card-gradient": "linear-gradient(135deg, #1e1e2f 0%, #2a2a3d 100%)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-reverse": "spin 1s linear infinite reverse",
      },
      transitionProperty: {
        "height": "height",
        "spacing": "margin, padding",
      },
    },
  },
  plugins: [],
};
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "forest-green": "#1F5130",
        "leaf-green": "#4C9A2A",
        "sun-yellow": "#F4B400",
        "earth-brown": "#5B3A29",
        charcoal: "#0A0A0A",
        "charcoal-800": "#121212",
        "charcoal-700": "#1a1a1a",
        "charcoal-600": "#222222",
        cream: "#F8F4E9",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.7) 60%, rgba(10,10,10,1) 100%)",
        "card-gradient":
          "linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.5) 50%, transparent 100%)",
        "section-gradient":
          "radial-gradient(ellipse at top, rgba(31,81,48,0.15) 0%, transparent 70%)",
        "yellow-glow":
          "radial-gradient(ellipse at center, rgba(244,180,0,0.15) 0%, transparent 70%)",
        "river-gradient":
          "linear-gradient(135deg, #1F5130 0%, #4C9A2A 50%, #1F5130 100%)",
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "wave-up": "waveUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        "slide-up": "slideUp 0.6s ease forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        waveUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(40px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      boxShadow: {
        "yellow-glow": "0 0 30px rgba(244,180,0,0.3)",
        "green-glow": "0 0 30px rgba(76,154,42,0.3)",
      },
    },
  },
  plugins: [],
};

export default config;

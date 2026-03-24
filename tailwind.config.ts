import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Brand colors ──────────────────────────────
        background: "#f1f6f1",    // body background
        surface:    "#ffffff",    // card / surface
        primary:    "#b0f0da",    // mint green (button 1)
        secondary:  "#6e61ff",    // purple (button 2)
        accent:     "#aff0d9",    // icon accent
        foreground: "#000000",    // text & border

        // ── Semantic ──────────────────────────────────
        danger:  "#ff6b6b",
        warning: "#ffd93d",
        success: "#b0f0da",       // reuse primary mint untuk success

        // ── Shades (untuk hover, disabled, dll) ───────
        "primary-hover":    "#8de8c5",
        "secondary-hover":  "#5849e0",
        "danger-hover":     "#e85555",
        "muted":            "#6b7280",
        "muted-foreground": "#9ca3af",
        "border":           "#000000",
      },

      fontFamily: {
        // Install: npx next install --save @next/font
        // Atau tambahkan di globals.css via Google Fonts
        sans:    ["var(--font-sans)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
        mono:    ["var(--font-mono)", "monospace"],
      },

      // ── Neo-brutalism shadows (hard shadow, no blur) ──
      boxShadow: {
        "neo":    "4px 4px 0px #000000",
        "neo-sm": "3px 3px 0px #000000",
        "neo-lg": "6px 6px 0px #000000",
        "neo-purple": "4px 4px 0px #6e61ff",
        "neo-mint":   "4px 4px 0px #b0f0da",
        "inner-neo":  "inset 2px 2px 0px #000000",
        "none":  "none",
      },

      borderWidth: {
        "neo": "2px",
      },

      // ── Animasi ──────────────────────────────────────
      keyframes: {
        "press": {
          "0%, 100%": { transform: "translate(0, 0)", boxShadow: "4px 4px 0px #000" },
          "50%":       { transform: "translate(4px, 4px)", boxShadow: "0px 0px 0px #000" },
        },
        "shake": {
          "0%, 100%": { transform: "translateX(0)" },
          "20%":      { transform: "translateX(-4px)" },
          "40%":      { transform: "translateX(4px)" },
          "60%":      { transform: "translateX(-4px)" },
          "80%":      { transform: "translateX(4px)" },
        },
        "slide-up": {
          "0%":   { transform: "translateY(12px)", opacity: "0" },
          "100%": { transform: "translateY(0)",    opacity: "1" },
        },
        "fade-in": {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "press":     "press 0.15s ease-in-out",
        "shake":     "shake 0.4s ease-in-out",
        "slide-up":  "slide-up 0.3s ease-out",
        "fade-in":   "fade-in 0.25s ease-out",
      },

      borderRadius: {
        "neo": "0px",   // neo-brutalism: no radius by default
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
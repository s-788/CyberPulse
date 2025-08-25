import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        orbitron: ["Orbitron", "monospace"],
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        border: "#3c2a55", // cyber border
        input: "#3c2a55",
        ring: "#2CA874",

        background: "#1A0B2E", // deep purple-black
        foreground: "#EAEAEA", // light text

        primary: {
          DEFAULT: "#2CA874", // neon green
          foreground: "#ffffff",
          glow: "#2CA874", // for glow effects
        },
        secondary: {
          DEFAULT: "#9B59B6", // cyber purple
          foreground: "#ffffff",
          glow: "#9B59B6",
        },
        destructive: {
          DEFAULT: "#ff4d4d",
          foreground: "#ffffff",
        },
        muted: {
          DEFAULT: "#2d1a42",
          foreground: "#c7c7c7",
        },
        accent: {
          DEFAULT: "#2CA874", // matching primary accent
          foreground: "#ffffff",
          glow: "#2CA874",
        },
        popover: {
          DEFAULT: "#241336",
          foreground: "#EAEAEA",
        },
        card: {
          DEFAULT: "#241336", // cyber card bg
          foreground: "#EAEAEA",
        },
        success: {
          DEFAULT: "#27ae60",
          foreground: "#ffffff",
        },
        warning: {
          DEFAULT: "#f39c12",
          foreground: "#ffffff",
        },
        sidebar: {
          DEFAULT: "#1A0B2E",
          foreground: "#EAEAEA",
          primary: "#2CA874",
          "primary-foreground": "#ffffff",
          accent: "#9B59B6",
          "accent-foreground": "#ffffff",
          border: "#3c2a55",
          ring: "#2CA874",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        glow: {
          "0%, 100%": { textShadow: "0 0 10px var(--tw-shadow-color)" },
          "50%": { textShadow: "0 0 20px var(--tw-shadow-color)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        glow: "glow 2s infinite alternate",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1A2540",
          900: "#0F1A2E",
          800: "#152037",
          700: "#1A2540",
          600: "#283556",
          500: "#3A4A6E",
          400: "#5A6A8C",
          300: "#7C8AA8",
          200: "#B5BECF",
          100: "#DCE1EA",
          50: "#EEF1F6",
        },
        cream: {
          DEFAULT: "#F5EFE6",
          50: "#FCF9F3",
          100: "#FBF7EF",
          200: "#F5EFE6",
          300: "#EDE3D2",
          400: "#DFD0B7",
        },
        gold: {
          DEFAULT: "#B89968",
          50: "#FAF4E8",
          100: "#F0E2C2",
          200: "#E3CC97",
          300: "#D4BC91",
          400: "#C9A977",
          500: "#B89968",
          600: "#A0814E",
          700: "#8F7548",
          800: "#705A36",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "Cambria", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.3em",
      },
    },
  },
  plugins: [],
};

export default config;

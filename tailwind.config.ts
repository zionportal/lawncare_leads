import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#1f2937",
        lawn: {
          50: "#f2fcf3",
          100: "#dcf7df",
          200: "#b8eebf",
          300: "#83df8f",
          400: "#47ca5d",
          500: "#21ab3f",
          600: "#178835",
          700: "#166b2f",
          800: "#175529",
          900: "#144523"
        }
      },
      boxShadow: {
        card: "0 18px 35px -25px rgba(15, 23, 42, 0.45)"
      }
    }
  },
  plugins: []
};

export default config;

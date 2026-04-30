/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy:   "#0F1B2D",
        accent: "#00B4D8",
        muted:  "#6B7A8F"
      }
    }
  },
  plugins: []
};

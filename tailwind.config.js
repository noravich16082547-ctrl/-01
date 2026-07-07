/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // "Project แต่ง" palette — fresh-market light mode:
        // sage for freshness/trust, saffron/marigold for warmth & appetite.
        sage: {
          50: "#f4f7f2",
          100: "#e6ede1",
          200: "#cddcc3",
          400: "#8fae7a",
          500: "#5f7f4c",
          600: "#4a6539",
          700: "#3a4f2d",
          900: "#22301a",
        },
        saffron: {
          50: "#fef8ec",
          100: "#fceccb",
          300: "#f5cd7e",
          400: "#eeb44f",
          500: "#e8a33d",
          600: "#c9822a",
        },
        cream: "#faf8f3",
        ink: "#2b2a26",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

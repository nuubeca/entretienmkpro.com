/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette tirée du logo : encre pétrole + or champagne sur blanc chaud.
        ink: { DEFAULT: "#0E2A36", deep: "#081C24", soft: "#1C3C4A" },
        paper: "#FAF8F3",
        sand: "#F1ECE2",
        line: "#E3DCCF",
        muted: "#55666E",
        // `gold` = ornement et texte sur fond sombre. `gold-deep` = texte sur fond clair (≥ 4.5:1).
        gold: { DEFAULT: "#C9AE6A", light: "#E9D9A0", deep: "#7A6426" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
      },
      transitionTimingFunction: {
        soft: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

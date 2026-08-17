// Loaded by Tailwind v4 through `@config` in src/styles/index.css.
// No require() of tailwindcss internals or plugins here: v4's config compat
// layer crashes on v3-style requires ("e is not a function"), and the
// fluid-type plugin's utilities are not used anywhere in src/.
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter Variable",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          "Apple Color Emoji",
          "Segoe UI Emoji",
          "Segoe UI Symbol",
          "Noto Color Emoji",
        ],
      },
      colors: {
        primary: "var(--color-primary)",
        secondary: "var(--color-secondary)",
      },
      textColor: {
        default: "var(--color-text)",
        offset: "var(--color-text-offset)",
      },
      backgroundColor: {
        default: "var(--color-background)",
        offset: "var(--color-background-offset)",
      },
      borderColor: {
        default: "var(--color-border)",
      },
    },
  },
};

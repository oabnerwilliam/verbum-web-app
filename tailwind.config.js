/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          default: "var(--color-background-default)",
        },
        surface: {
          default: "var(--color-surface-default)",
          elevated: "var(--color-surface-elevated)",
          overlay: "var(--color-surface-overlay)",
          inverse: "var(--color-surface-inverse)",
        },
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          disabled: "var(--color-text-disabled)",
          inverse: "var(--color-text-inverse)",
        },
        primary: {
          default: "var(--color-primary-default)",
          hover: "var(--color-primary-hover)",
          text: "var(--color-primary-text)",
        },
        success: {
          default: "var(--color-success-default)",
          hover: "var(--color-success-hover)",
          text: "var(--color-success-text)",
        },
        error: {
          default: "var(--color-error-default)",
          hover: "var(--color-error-hover)",
          text: "var(--color-error-text)",
        },
      },
      spacing: {
        xs: "0.25rem",
        sm: "0.5rem",
        md: "1rem",
        lg: "1.5rem",
      },
      borderRadius: {
        sm: "0.75rem",
        md: "1.25rem",
        lg: "2rem",
      },
      fontFamily: {
        sans: ['"Rubik"', "sans-serif"],
      },
      fontSize: {
        title: ["5rem", { lineHeight: "1" }],
        body: ["1.125rem", { lineHeight: "1.5" }],
        caption: ["0.9375rem", { lineHeight: "1.5" }],
      },
    },
  },
  plugins: [],
}

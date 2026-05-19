import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-primary)"],
        display: ["var(--font-display)"],
      },
      colors: {
        brand: {
          primary: "var(--color-primary)",
          "primary-light": "var(--color-primary-light)",
          "primary-dark": "var(--color-primary-dark)",
          secondary: "var(--color-secondary)",
          "secondary-light": "var(--color-secondary-light)",
          coral: "var(--color-coral)",
          "coral-dark": "var(--color-coral-dark)",
          gold: "var(--color-gold)",
          teal: "var(--color-teal)",
          "teal-light": "var(--color-teal-light)",
          blue: "var(--color-blue)",
          lavender: "var(--color-lavender)",
          sage: "var(--color-sage)",
          warm: "var(--color-warm)",
        },
      },
      maxWidth: {
        site: "var(--max-width)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
      },
    },
  },
  plugins: [],
};

export default config;

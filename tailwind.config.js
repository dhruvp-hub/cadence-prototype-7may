/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["IBM Plex Sans", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          50: "#f7f5f0",
          100: "#ebe6db",
          200: "#d4cab5",
          300: "#a89e85",
          400: "#6b6452",
          500: "#3d3a32",
          600: "#2a2823",
          700: "#1c1b18",
          800: "#13120f",
          900: "#0a0a08",
        },
        oxblood: {
          50: "#faf2f1",
          100: "#f0d9d5",
          200: "#dba39a",
          300: "#b86b5e",
          400: "#923d31",
          500: "#6e1f15",
          600: "#5a1610",
          700: "#42100b",
          800: "#2d0a07",
        },
        sage: {
          100: "#e6e8df",
          300: "#a4ad8e",
          500: "#6b7553",
          700: "#3f4632",
        },
        amber: {
          100: "#f5e8c8",
          300: "#d9b25a",
          500: "#a07820",
        },
      },
    },
  },
  plugins: [],
};

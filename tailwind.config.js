/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#16a34a",
          hover: "#15803d",
          light: "#f0fdf4",
          border: "#bbf7d0",
        },
        civic: {
          blue: "#2563eb",
          sky: "#38bdf8",
        },
      },
      borderRadius: {
        sm: "10px",
        md: "18px",
        lg: "28px",
      },
    },
  },
  plugins: [],
};

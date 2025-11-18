/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{html,js,ts,jsx,tsx}",
  ],
  safelist: [
    // Button classes that use dynamic color names
    {
      pattern: /^btn-(blue|red|green|yellow|gray|indigo|cyan|purple|pink|emerald)-(xs|sm|md|lg)$/,
    },
    // Grid column classes for dynamic dropdown layouts
    {
      pattern: /^grid-cols-(1|2|3|4|5|6)$/,
    },
  ],
  theme: {
    extend: {
      screens: {
        'sm': '480px',
      },
      boxShadow: {
        'DEFAULT': '0 0 10px rgba(5, 5, 5, 0.4)',
      },
    },
  },
  plugins: [],
}
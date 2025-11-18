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
  ],
  theme: {
    extend: {
      screens: {
        'sm': '480px',
      },
    },
  },
  plugins: [],
}
import forms from '@tailwindcss/forms'
import typography from '@tailwindcss/typography'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,jsx,ts,tsx,svg,astro}'],
  theme: {
    extend: {
      colors: {
        'brand-yellow': '#fabe28',
        'brand-light-yellow': '#fff8e8',
        'brand-pink': '#cf0a7d',
      },
      fontSize: { xxs: '0.7rem' },
      typography: {
        DEFAULT: {
          // Tell the plugin to not add any classes to anchor tags
          // since we always use the Link component which is styled already.
          css: { a: false },
        },
      },
    },
    fontFamily: {
      sans: ['Barlow', 'Segoe UI', 'Tahoma', 'sans-serif'],
      condensed: ['Barlow Condensed', 'sans-serif'],
      semi: ['Barlow Semi Condensed', 'sans-serif'],
    },
  },
  plugins: [typography, forms],
}

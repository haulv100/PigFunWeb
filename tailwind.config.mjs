/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A1628',
          deep: '#06101C',
          soft: '#12233A',
          mist: '#1A3352',
        },
        brand: {
          blue: '#1E5EFF',
          cyan: '#3DD6F5',
          yellow: '#FFD400',
          pink: '#FFB6C8',
        },
        foam: '#E8F4FF',
        ink: '#0B1A2B',
      },
      fontFamily: {
        display: ['"Syne"', 'system-ui', 'sans-serif'],
        sans: ['"Figtree"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(61, 214, 245, 0.18)',
      },
      backgroundImage: {
        'sea-fade':
          'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(30, 94, 255, 0.28), transparent 60%), radial-gradient(ellipse 70% 50% at 80% 20%, rgba(61, 214, 245, 0.12), transparent 55%), linear-gradient(180deg, #06101C 0%, #0A1628 45%, #12233A 100%)',
        horizon:
          'linear-gradient(180deg, #0A1628 0%, #12233A 55%, #1A3352 100%)',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
};

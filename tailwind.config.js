export default {
  content: ['./src/**/*.{astro,js,jsx,md}'],
  theme: { extend: {
    colors: { navy: { DEFAULT: '#0B1F3A', 800: '#11294a', 700: '#1a365c' }, gold: { DEFAULT: '#C9A54C', light: '#E3C77E', dark: '#8C6F24' }, paper: '#F8F9FA' },
    fontFamily: { serif: ['"Playfair Display"', 'Merriweather', 'serif'], sans: ['Inter', 'Roboto', 'sans-serif'] },
    keyframes: { pulseRing: { '0%': { boxShadow: '0 0 0 0 rgba(37,211,102,.55)' }, '70%': { boxShadow: '0 0 0 16px rgba(37,211,102,0)' }, '100%': { boxShadow: '0 0 0 0 rgba(37,211,102,0)' } } },
    animation: { 'pulse-ring': 'pulseRing 2.4s infinite' },
  } },
  plugins: [],
}

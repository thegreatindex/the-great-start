/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        obsidian: '#050505',
        carbon: '#0b0b0c',
        ember: {
          50: '#fff7ed',
          100: '#ffedd5',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
        bone: '#f8f4ed',
      },
      boxShadow: {
        glow: '0 0 44px rgba(249, 115, 22, 0.24)',
        'glow-soft': '0 0 80px rgba(251, 146, 60, 0.12)',
        glass: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 24px 80px rgba(0,0,0,0.45)',
      },
      backgroundImage: {
        'cinematic-radial': 'radial-gradient(circle at top left, rgba(249,115,22,0.26), transparent 34%), radial-gradient(circle at 85% 8%, rgba(255,255,255,0.08), transparent 30%), linear-gradient(145deg, #050505 0%, #0b0b0c 46%, #14100d 100%)',
        'glass-gradient': 'linear-gradient(145deg, rgba(255,255,255,0.09), rgba(255,255,255,0.025))',
      },
      animation: {
        float: 'float 9s ease-in-out infinite',
        pulseGlow: 'pulseGlow 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -14px, 0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.85' },
        },
      },
    },
  },
  plugins: [],
};

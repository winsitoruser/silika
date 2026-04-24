/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'boil-dark': '#03161A',
        'boil-darker': '#020D11',
        'boil-primary': '#59C3D1',
        'boil-secondary': '#1E6A9E',
        'boil-accent': '#9ECAFF',
        'boil-success': '#22C55E',
        'boil-card': '#0F1419',
        'boil-border': '#1A2A35',
        'primary': '#59C3D1',
        'secondary': '#1E6A9E',
        'accent': '#9ECAFF',
        'success': '#22C55E',
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['var(--font-jakarta)', 'system-ui', '-apple-system', 'sans-serif'],
        audiowide: ['var(--font-jakarta)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['IBM Plex Mono', 'SF Mono', 'Courier New', 'monospace'],
        formal: ['var(--font-inter)', 'Helvetica Neue', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.03em',
        tight: '-0.02em',
        normal: '0',
        wide: '0.02em',
        wider: '0.04em',
        widest: '0.08em',
        luxury: '0.1em',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'energy-glow': 'radial-gradient(circle at center, rgba(89, 195, 209, 0.08) 0%, transparent 70%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(89, 195, 209, 0.5), 0 0 10px rgba(89, 195, 209, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(89, 195, 209, 0.8), 0 0 30px rgba(89, 195, 209, 0.5)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}

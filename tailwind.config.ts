/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      colors: {
        primary: {
          50:  '#e6f8fc',
          100: '#bfeef8',
          200: '#93e1f3',
          300: '#5fd2ee',
          400: '#2fc6ea',
          500: '#1fabe1',
          600: '#0e7da7',
          700: '#0c5f81',
          800: '#09445f',
          900: '#062b3a',
          DEFAULT: '#1fabe1',
        },
        gold: {
          500: '#ffdb07',
        },
        dark: {
          900: '#0a0a0f',
          800: '#12121a',
          700: '#1a1a28',
          600: '#242436',
          500: '#2e2e48',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease forwards',
        'slide-up': 'slideUp 0.6s ease forwards',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(30px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        glow: { from: { boxShadow: '0 0 20px rgba(31,171,225,0.18)' }, to: { boxShadow: '0 0 40px rgba(14,125,167,0.28)' } },
      }
    },
  },
  plugins: [],
}

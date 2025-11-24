/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        saffron: {
          50: '#fff8ed',
          100: '#ffeccd',
          200: '#ffd896',
          300: '#ffbe5e',
          400: '#ff9933', // Primary saffron
          500: '#ff8811',
          600: '#e06306',
          700: '#b9480a',
          800: '#963810',
          900: '#7c2f11',
        },
        dharma: {
          green: '#138808',
          gold: '#FFD700',
          orange: '#FF9933',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'sanskrit': ['Noto Sans Devanagari', 'serif'],
      },
      animation: {
        'flame': 'flame 2s ease-in-out infinite alternate',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        flame: {
          '0%': { transform: 'rotate(-1deg) scale(1.02)' },
          '100%': { transform: 'rotate(1deg) scale(0.98)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #ff9933' },
          '100%': { boxShadow: '0 0 20px #ff9933, 0 0 30px #ff9933' }
        }
      },
      backgroundImage: {
        'mandala': "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><circle cx=\"50\" cy=\"50\" r=\"2\" fill=\"%23ff9933\" opacity=\"0.1\"/><circle cx=\"50\" cy=\"50\" r=\"10\" fill=\"none\" stroke=\"%23ff9933\" stroke-width=\"0.5\" opacity=\"0.2\"/><circle cx=\"50\" cy=\"50\" r=\"20\" fill=\"none\" stroke=\"%23ff9933\" stroke-width=\"0.5\" opacity=\"0.15\"/></svg>')",
        'yantra': "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><polygon points=\"50,10 70,70 10,70\" fill=\"none\" stroke=\"%23FFD700\" stroke-width=\"0.5\" opacity=\"0.3\"/><polygon points=\"50,90 30,30 90,30\" fill=\"none\" stroke=\"%23FFD700\" stroke-width=\"0.5\" opacity=\"0.3\"/></svg>')",
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}
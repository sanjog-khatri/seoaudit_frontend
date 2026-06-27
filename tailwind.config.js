/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#EEF1F2',
        ink: '#12161B',
        stamp: {
          red: '#C5283D',
          amber: '#E2A33B',
          green: '#2F9E5B',
          blue: '#3A5FC4'
        },
        line: '#C7CDD1'
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        sans: ['Inter', 'ui-sans-serif', 'sans-serif']
      },
      keyframes: {
        'stamp-in': {
          '0%': { transform: 'scale(1.6) rotate(-12deg)', opacity: '0' },
          '60%': { transform: 'scale(0.95) rotate(-2deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(-3deg)', opacity: '1' }
        },
        'scan-sweep': {
          '0%': { top: '0%', opacity: '0.15' },
          '50%': { opacity: '1' },
          '100%': { top: '100%', opacity: '0.15' }
        }
      },
      animation: {
        'stamp-in': 'stamp-in 0.45s ease-out forwards',
        'scan-sweep': 'scan-sweep 1.6s ease-in-out infinite'
      }
    }
  },
  plugins: []
}

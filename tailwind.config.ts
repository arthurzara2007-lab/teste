import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#05040a',
        accent: '#8b5cf6'
      },
      animation: {
        aurora: 'aurora 16s ease infinite',
        scanline: 'scanline 8s linear infinite'
      },
      keyframes: {
        aurora: {
          '0%,100%': { transform: 'translateX(-12%) translateY(-10%)' },
          '50%': { transform: 'translateX(12%) translateY(8%)' }
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' }
        }
      }
    }
  },
  plugins: []
} satisfies Config;

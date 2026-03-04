import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#f8f7f4',
        sand: '#ece8e1',
        stone: '#7f756a',
        charcoal: '#2e2923',
        gold: '#ba945e'
      },
      boxShadow: {
        soft: '0 10px 30px rgba(62, 50, 35, 0.08)',
        glow: '0 20px 45px rgba(186, 148, 94, 0.15)'
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        display: ['var(--font-manrope)', 'sans-serif']
      },
      animation: {
        float: 'float 6s ease-in-out infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' }
        }
      }
    }
  },
  plugins: []
};

export default config;

import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        black: '#0A0A0A',
        charcoal: '#1A1A1A',
        gold: '#C9A227',
        'gold-light': '#E0C158',
        white: '#FFFFFF',
        offwhite: '#F8F7F4',
        gray: '#6B6B6B',
        border: '#2A2A2A',
        admin: {
          bg: '#F5F5F5',
          card: '#FFFFFF',
          border: '#E5E5E5',
          text: '#1A1A1A',
          'text-muted': '#6B6B6B',
          gold: '#C9A227',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'slide-right': 'slideRight 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'gold-shimmer': 'goldShimmer 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(30px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideRight: { '0%': { opacity: '0', transform: 'translateX(-20px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        scaleIn: { '0%': { opacity: '0', transform: 'scale(0.95)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        goldShimmer: { '0%, 100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
        float: { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-15px)' } },
        pulseGold: { '0%, 100%': { boxShadow: '0 0 0 0 rgba(201, 162, 39, 0.4)' }, '50%': { boxShadow: '0 0 0 10px rgba(201, 162, 39, 0)' } },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A227 0%, #E0C158 50%, #C9A227 100%)',
        'black-gradient': 'linear-gradient(180deg, #0A0A0A 0%, #1A1A1A 100%)',
        'hero-pattern': 'radial-gradient(ellipse at center, rgba(201, 162, 39, 0.08) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
}
export default config
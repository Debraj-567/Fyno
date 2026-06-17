import type { Config } from 'tailwindcss';

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        satoshi: ['Satoshi', 'Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        inter: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Bricolage Grotesque', 'Satoshi', 'sans-serif'],
      },
      colors: {
        // Updated palette inspired by the provided image
        ivory: '#FFFFFF', 
        lavender: {
          50: '#F5F3FF', // Very light lavender for section backgrounds
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED', // Vibrant Violet/Purple
        },
        neutral: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
        },
        slate: {
          950: '#020617',
          900: '#0F172A',
          800: '#1E293B',
          600: '#475569',
          400: '#94A3B8',
        },
        primary: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#6366F1', // Indigo-500
          600: '#4F46E5', // Indigo-600 (Main Brand CTA)
          700: '#4338CA',
          800: '#3730A3',
          900: '#312E81',
        },
        accent: {
          500: '#8B5CF6', // Lavender-500
          600: '#7C3AED', // Lavender-600
        }
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
        '160': '40rem',
        'cinematic': '10rem', // Massive breathing room
        'section': '8rem',
      },
      fontSize: {
        'display-lg': ['clamp(4rem, 10vw, 7.5rem)', { lineHeight: '0.95', letterSpacing: '-0.05em', fontWeight: '800' }],
        'display': ['clamp(3rem, 7vw, 5.5rem)', { lineHeight: '1', letterSpacing: '-0.04em', fontWeight: '700' }],
        'h1': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '600' }],
        'h2': ['2.75rem', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '600' }],
        'h3': ['1.5rem', { lineHeight: '1.4', letterSpacing: '-0.01em', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7', fontWeight: '400' }],
        'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
      },
      animation: {
        'liquid-mesh': 'liquid 20s ease-in-out infinite',
        'float-luxury': 'float 8s ease-in-out infinite',
      },
      keyframes: {
        liquid: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(1deg)' },
        },
      },
      boxShadow: {
        'luxury': '0 20px 50px rgba(0, 0, 0, 0.05)',
        'luxury-hover': '0 30px 60px rgba(0, 0, 0, 0.1)',
        'glow-blue': '0 0 40px rgba(79, 70, 229, 0.15)',
      },
    },
  },
  plugins: [],
} satisfies Config;

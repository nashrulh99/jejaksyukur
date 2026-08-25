import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx,mdx}',
    './src/components/**/*.{ts,tsx}',
    './src/content/**/*.mdx',
  ],
  theme: {
    extend: {
      colors: {
        // Palet Jejak Syukur
        hutan: {
          DEFAULT: '#16302B', // hijau hutan
          700: '#1E413A',
          600: '#2A564C',
          500: '#3A6B5F',
        },
        surya: {
          DEFAULT: '#E89B3C', // amber matahari terbit
          600: '#D2842A',
          300: '#F2C084',
        },
        kabut: {
          DEFAULT: '#F7F2E4', // krem kabut
          200: '#EFE7D2',
          300: '#E2D7BC',
        },
        pagi: {
          DEFAULT: '#6FA8AA', // biru kabut pagi
          600: '#548D90',
          200: '#A9CBCC',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-serif', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        prose: '68ch',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        drift: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        drift: 'drift 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;

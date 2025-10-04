import type { Config } from 'tailwindcss';
import { heroui } from '@heroui/react';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#F2F2F2',
        foreground: '#2C2C2C',
        card: '#FFFFFF',
        'card-foreground': '#2C2C2C',
        popover: '#FFFFFF',
        'popover-foreground': '#2C2C2C',
        primary: {
          50: '#FEE9ED',
          100: '#FCD3DB',
          200: '#F9A7B7',
          300: '#F67B93',
          400: '#F34F6F',
          500: '#D9043D',
          600: '#BF0426',
          700: '#8F031C',
          800: '#5F0213',
          900: '#2F0109',
          DEFAULT: '#D9043D',
          foreground: '#FFFFFF',
        },
        secondary: {
          50: '#F0F6FB',
          100: '#E1EDF7',
          200: '#C3DBEF',
          300: '#A5C9E7',
          400: '#9CBCD9',
          500: '#7AA3C9',
          600: '#5882A9',
          700: '#42627F',
          800: '#2C4154',
          900: '#16212A',
          DEFAULT: '#9CBCD9',
          foreground: '#2C2C2C',
        },
        muted: {
          50: '#F5F1EE',
          100: '#EBE3DD',
          200: '#D7C7BB',
          300: '#C3AB99',
          400: '#AF8F77',
          500: '#A67C63',
          600: '#85634F',
          700: '#644A3B',
          800: '#423228',
          900: '#211914',
          DEFAULT: '#A67C63',
          foreground: '#FFFFFF',
        },
        accent: {
          50: '#FEE9ED',
          100: '#FCD3DB',
          200: '#F9A7B7',
          300: '#F67B93',
          400: '#F34F6F',
          500: '#D9043D',
          600: '#BF0426',
          700: '#8F031C',
          800: '#5F0213',
          900: '#2F0109',
          DEFAULT: '#BF0426',
          foreground: '#FFFFFF',
        },
        destructive: {
          DEFAULT: '#BF0426',
          foreground: '#FFFFFF',
        },
        border: '#E0E0E0',
        input: '#FFFFFF',
        ring: '#9CBCD9',
        'chart-1': '#BF0426',
        'chart-2': '#D9043D',
        'chart-3': '#9CBCD9',
        'chart-4': '#A67C63',
        'chart-5': '#F2F2F2',

        // Sidebar
        sidebar: '#FFFFFF',
        'sidebar-foreground': '#2C2C2C',
        'sidebar-primary': '#D9043D',
        'sidebar-primary-foreground': '#FFFFFF',
        'sidebar-accent': '#9CBCD9',
        'sidebar-accent-foreground': '#2C2C2C',
        'sidebar-border': '#E0E0E0',
        'sidebar-ring': '#9CBCD9',
      },

      borderRadius: {
        sm: '0.375rem', // radius - 4px
        md: '0.5rem',   // radius - 2px
        lg: '0.625rem', // radius
        xl: '0.875rem', // radius + 4px
      },

      boxShadow: {
        sm: '0 1px 2px rgba(0,0,0,0.05)',
        md: '0 4px 6px rgba(0,0,0,0.1)',
        lg: '0 10px 15px rgba(0,0,0,0.15)',
      },

      keyframes: {
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
      },

      animation: {
        shimmer: 'shimmer 1.5s infinite',
        fadeIn: 'fadeIn 0.5s ease-in-out',
      },
    },
  },
  darkMode: 'class', // aún puedes usar dark mode si lo deseas
  plugins: [heroui()],
};

export default config;

import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          100: '#E5F3FF',
          300: '#4CA6FE',
          400: '#1B8BFE',
          500: '#015AB2',
        },
        secondary: {
          300: '#F17B2B',
          400: '#C2540A',
        },
        neutral: {
          100: '#FFFFFF',
          200: '#F6F8FA',
          300: '#ECEFF3',
          400: '#DFE1E7',
          600: '#9CA6B8',
          700: '#666D80',
          900: '#161922',
        },
        error: {
          300: '#DF1C41',
        },
        warning: {
          300: '#F2AE40',
        },
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        '2xl': '32px',
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      fontSize: {
        'xs': ['12px', { lineHeight: '160%' }],
        'sm': ['14px', { lineHeight: '160%' }],
        'md': ['16px', { lineHeight: '160%' }],
        'lg': ['18px', { lineHeight: '160%' }],
      },
    },
  },
  plugins: [],
}
export default config

import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/lib/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a'
        },
        danger: '#d92d20',
        success: '#16a34a',
        warning: '#f59e0b'
      },
      boxShadow: {
        card: '0 20px 50px rgba(15, 23, 42, 0.08)'
      },
      backgroundImage: {
        'hero-pattern': "radial-gradient(circle at top, rgba(59, 130, 246, 0.08), transparent 40%)"
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
};

export default config;

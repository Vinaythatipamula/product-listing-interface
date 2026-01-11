/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'institutional': {
          'gray': {
            50: '#f8fafc',
            100: '#f1f5f9',
            200: '#e2e8f0',
            300: '#cbd5e1',
            400: '#94a3b8',
            500: '#64748b',
            600: '#475569',
            700: '#334155',
            800: '#1e293b',
            900: '#0f172a',
          },
          'accent': '#3b82f6',
          'accent-hover': '#2563eb',
          'accent-light': '#dbeafe',
          'primary': '#6366f1',
          'primary-light': '#e0e7ff',
        },
        'category': {
          'apparel': '#fef3c7',
          'electronics': '#dbeafe',
          'packaging': '#d1fae5',
          'home': '#fce7f3',
          'building': '#f3e8ff',
        }
      },
      spacing: {
        '4': '4px',
        '8': '8px',
        '16': '16px',
        '24': '24px',
        '32': '32px',
      },
      transitionDuration: {
        'smooth': '200ms',
      },
      boxShadow: {
        'soft': '0 2px 8px 0 rgba(0, 0, 0, 0.06)',
        'medium': '0 4px 12px 0 rgba(0, 0, 0, 0.08)',
        'large': '0 8px 24px 0 rgba(0, 0, 0, 0.12)',
        'hover': '0 6px 20px 0 rgba(59, 130, 246, 0.15)',
      },
      backgroundImage: {
        'gradient-light': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-accent': 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
      }
    },
  },
  plugins: [],
}


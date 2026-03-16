/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4A6CF7',
          light: '#6B8AFF',
          dark: '#2E5CFF',
        },
        secondary: {
          light: '#E8F0FE',
          gray: '#F5F7FA',
        },
        functional: {
          success: '#52C41A',
          warning: '#FA8C16',
          text: '#1F2937',
          textMuted: '#6B7280',
        }
      },
      borderRadius: {
        'card': '12px',
        'card-lg': '16px',
        'pill': '24px',
      },
      boxShadow: {
        'card': '0 2px 8px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 4px 12px rgba(74, 108, 247, 0.1)',
        'button': '0 4px 12px rgba(74, 108, 247, 0.3)',
      },
      fontFamily: {
        sans: ['PingFang SC', '思源黑体', 'Microsoft YaHei', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

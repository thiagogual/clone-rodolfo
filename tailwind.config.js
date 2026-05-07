/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary-green': '#36D54F',
        'dark-green': '#1a7a2e',
        'darker-green': '#0f4d1f',
        'light-green': '#4ade80',
        'gray-bg': '#f8f9fa',
        'gray-text': '#6b7280',
        'dark-bg': '#0a0a0a',
        'dark-card': '#1a1a1a',
        // Cores para badges de tecnologia
        'tech-html': '#e34c26',
        'tech-css': '#264de4',
        'tech-js': '#f0db4f',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}

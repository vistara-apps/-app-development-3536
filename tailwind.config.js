/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220 89.8% 46.1%)',
        accent: 'hsl(218, 92%, 56%)',
        background: 'hsl(220 78% 97%)',
        surface: 'hsl(0 0% 100%)',
        text: 'hsl(220 47% 27%)',
        border: 'hsl(220 47% 87%)',
        dark: {
          bg: 'hsl(222 35% 8%)',
          surface: 'hsl(220 35% 12%)',
          text: 'hsl(0 0% 100%)',
          border: 'hsl(220 35% 20%)'
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px'
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.06)',
        'modal': '0 12px 32px hsla(0, 0%, 0%, 0.12)'
      }
    },
  },
  plugins: [],
  darkMode: 'class'
}
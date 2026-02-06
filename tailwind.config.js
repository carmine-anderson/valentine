/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-pink': '#FF69B4',
        'light-pink': '#FFB6C1',
        'primary-red': '#FF0000',
        'crimson': '#DC143C',
      },
      fontFamily: {
        'pacifico': ['Pacifico', 'cursive'],
        'poppins': ['Poppins', 'sans-serif'],
      },
      animation: {
        'fadeIn': 'fadeIn 1s ease-in',
        'slideDown': 'slideDown 1s ease-out',
        'fadeInUp': 'fadeInUp 0.8s ease-out backwards',
        'bounceIn': 'bounceIn 1s ease-out',
        'scaleIn': 'scaleIn 0.8s ease-out',
        'zoomIn': 'zoomIn 0.8s ease-out',
        'pulse-custom': 'pulse 2s ease-in-out infinite',
        'wiggle': 'wiggle 0.5s ease-in-out',
        'fall': 'fall linear forwards',
      },
      keyframes: {
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        slideDown: {
          'from': { opacity: '0', transform: 'translateY(-50px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInUp: {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceIn: {
          '0%': { opacity: '0', transform: 'scale(0.3)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)' },
        },
        scaleIn: {
          'from': { opacity: '0', transform: 'scale(0)' },
          'to': { opacity: '1', transform: 'scale(1)' },
        },
        zoomIn: {
          'from': { opacity: '0', transform: 'scale(0.5)' },
          'to': { opacity: '1', transform: 'scale(1)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(0deg) scale(1.1)' },
          '25%': { transform: 'rotate(-5deg) scale(1.1)' },
          '75%': { transform: 'rotate(5deg) scale(1.1)' },
        },
        fall: {
          'to': { transform: 'translateY(100vh) rotate(360deg)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}

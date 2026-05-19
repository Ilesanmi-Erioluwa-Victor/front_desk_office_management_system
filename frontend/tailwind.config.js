/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      colors: {
        primary: '#1E3A5F',
        accent: '#2E86AB',
        success: '#28A745',
        warning: '#FFC107',
        danger: '#DC3545',
        background: '#F4F6F9',
        card: '#FFFFFF',
        textPrimary: '#1A1A2E',
        textSecondary: '#6B7280',
        borderColor: '#E5E7EB'
      }
    }
  },
  plugins: []
};

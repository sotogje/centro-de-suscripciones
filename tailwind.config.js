/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0F17', // Deep Black (Diseno.md)
        surface: '#111827',    // Dark Gray (Diseno.md)
        primary: '#8b5cf6',    // Violet 500
        secondary: '#64748b',  // Slate 500
        accent: '#c084fc',     // Violet 400
        danger: '#ef4444',     // Red 500
        success: '#22c55e',    // Green 500
        amber: '#f59e0b',      // Amber 500
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

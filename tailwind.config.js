/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#020205",
        navy: {
          950: "#030307",
          900: "#0b0c10",
          800: "#15161e",
        },
        brand: {
          emerald: "#10B981",
          cobalt: "#2F6FEB",
        },
        text: {
          primary: "#FAFAFA",
          secondary: "#94A3B8",
          muted: "#475569",
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"Geist Mono"', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}

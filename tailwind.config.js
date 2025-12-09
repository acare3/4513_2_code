/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: "#39a59cff",
        secondary: "#d7d6ecfc",
        accent: "#f97316",
        neutral: "#202e5275",
        "base-100": "#f8fafc",
        "base-200": "#eef2f6",
        "base-300": "#d6e0ea",
        info: "#06b6d4",
        success: "#004d1c",
        warning: "#f59e0b",
        error: "#ef4444",
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        fancypants: {
          primary: '#0d9488',
          secondary: '#2563eb',
          accent: '#f97316',
          neutral: '#0f172a',
          'base-100': '#f8fafc',
          'base-200': '#eef2f6',
          'base-300': '#d6e0ea',
          info: '#06b6d4',
          success: '#16a34a',
          warning: '#f59e0b',
          error: '#ef4444',
        },
      },
    ],
  },
};

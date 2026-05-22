/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'space-black': '#000000',
        'space-deep': '#050508',
        'space-navy': '#0a0d18',
        'space-mid': '#111420',
        'mars-red': '#c0392b',
        'mars-light': '#e74c3c',
        'mars-dark': '#7f1d1d',
        'mars-dust': '#a0522d',
        'mars-rust': '#8b3a2a',
        'terracotta': '#cc6b49',
        'terracotta-light': '#e8956d',
        'metallic-gold': '#b8860b',
        'metallic-bronze': '#8c7853',
        'metallic-steel': '#6b7b8f',
        'tech-blue': '#2980b9',
        'tech-cyan': '#17a2b8',
        'terminal-green': '#27ae60',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'bounce-slow': 'bounce 3s ease-in-out infinite',
        'spin-slow': 'spin 4s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'scan-line': 'scanLine 8s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      backgroundImage: {
        'mars-gradient': 'linear-gradient(180deg, #000000 0%, #1a0f0a 40%, #000000 100%)',
        'deep-space': 'radial-gradient(ellipse at 50% 0%, #0a0d18 0%, #000000 70%)',
      },
    },
  },
  plugins: [],
};

import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'neon-blue': '#ff003c',
        'neon-cyan': '#ff003c',
        'neon-gold': '#ff003c',
        'neon-red': '#ff003c',
        'dark-bg': '#0a0e27',
        'dark-panel': '#0f1423',
        'dark-red-bg': '#1a0505',
        'dark-red-panel': '#2a0808',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        'space-mono': ['Space Mono', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 20px rgba(255, 0, 60, 0.5)',
        'glow-lg': '0 0 40px rgba(255, 0, 60, 0.6)',
        'glow-red': '0 0 20px rgba(255, 0, 60, 0.5)',
        'glow-red-lg': '0 0 40px rgba(255, 0, 60, 0.6)',
      },
      animation: {
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'spin-fast': 'spin 5s linear infinite',
        'spin-reverse': 'spinReverse 15s linear infinite',
        'spin-reverse-slow': 'spinReverse 30s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'flicker': 'flicker 4s infinite',
        'nano-build': 'nanoBuild 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        spinReverse: {
          'from': { transform: 'rotate(360deg)' },
          'to': { transform: 'rotate(0deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        flicker: {
          '0%': { opacity: '1' },
          '3%': { opacity: '0.4' },
          '6%': { opacity: '1' },
          '7%': { opacity: '0.4' },
          '8%': { opacity: '1' },
          '9%': { opacity: '1' },
          '10%': { opacity: '0.1' },
          '11%': { opacity: '1' },
          '100%': { opacity: '1' },
        },
        nanoBuild: {
          '0%': { 
            opacity: '0', 
            transform: 'translateY(20px) scale(0.95)', 
            filter: 'brightness(2) contrast(1.5) blur(4px)' 
          },
          '50%': { 
            opacity: '0.8', 
            filter: 'brightness(1.5) contrast(1.2) blur(1px)' 
          },
          '100%': { 
            opacity: '1', 
            transform: 'translateY(0) scale(1)', 
            filter: 'brightness(1) contrast(1) blur(0)' 
          },
        }
      },
    },
  },
  plugins: [],
}
export default config

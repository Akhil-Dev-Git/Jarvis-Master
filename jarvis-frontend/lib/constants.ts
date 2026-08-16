/**
 * Design system colors and constants
 */
export const colors = {
  // Neon colors
  neonBlue: '#0099ff',
  neonCyan: '#00d9ff',
  neonGold: '#ffb300',
  
  // Dark backgrounds
  darkBg: '#0a0e27',
  darkPanel: '#0f1423',
  darkAccent: '#1a1f3a',
  
  // Text colors
  textPrimary: '#ffffff',
  textSecondary: '#a0a8c0',
  textAccent: '#00d9ff',
  
  // Status colors
  success: '#00ff88',
  warning: '#ffb300',
  error: '#ff3366',
  info: '#00d9ff',
}

export const fonts = {
  title: 'Orbitron, sans-serif',
  body: 'Space Mono, monospace',
}

export const shadows = {
  glow: '0 0 20px rgba(0, 217, 255, 0.5)',
  glowLg: '0 0 40px rgba(0, 153, 255, 0.6)',
  glowGold: '0 0 20px rgba(255, 179, 0, 0.5)',
}

export const breakpoints = {
  mobile: '640px',
  tablet: '768px',
  desktop: '1024px',
  wide: '1280px',
  ultraWide: '1536px',
}

export const durations = {
  fast: 200,
  normal: 300,
  slow: 500,
  slower: 800,
  slowest: 1200,
}

/**
 * Common CSS classes for glassmorphism and effects
 */
export const glassClasses = {
  panel: 'bg-dark-panel/80 backdrop-blur-xl border border-neon-cyan/20 rounded-lg shadow-2xl',
  button: 'bg-dark-panel/60 hover:bg-dark-panel/80 backdrop-blur-lg border border-neon-blue/30 hover:border-neon-cyan/60 rounded-lg transition-all',
  input: 'bg-dark-panel/40 backdrop-blur-lg border border-neon-cyan/20 focus:border-neon-cyan/60 text-white rounded-lg transition-all',
}

export const glowClasses = {
  neonBlue: 'text-neon-blue shadow-neon-blue animate-pulse',
  neonCyan: 'text-neon-cyan shadow-glow-neon-cyan animate-pulse',
  neonGold: 'text-neon-gold shadow-glow-neon-gold',
}

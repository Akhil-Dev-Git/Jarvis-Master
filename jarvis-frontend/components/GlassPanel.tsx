'use client'

import React, { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface GlassPanelProps {
  children: ReactNode
  className?: string
  variant?: 'primary' | 'secondary' | 'accent'
  animated?: boolean
  glowIntensity?: 'low' | 'medium' | 'high'
}

/**
 * Glassmorphism panel component with optional glow and animations
 */
export const GlassPanel: React.FC<GlassPanelProps> = ({
  children,
  className = '',
  variant = 'primary',
  animated = true,
  glowIntensity = 'medium',
}) => {
  const variants = {
    primary: 'bg-dark-panel/80 border-neon-red/20 shadow-lg',
    secondary: 'bg-dark-panel/40 border-neon-red/10 shadow-md',
    accent: 'bg-dark-panel/60 border-neon-gold/20 shadow-xl',
  }

  const glowEffects = {
    low: 'shadow-glow/20',
    medium: 'shadow-glow/50',
    high: 'shadow-glow',
  }

  const baseClasses = `
    rounded-xl backdrop-blur-xl border
    transition-all duration-300
    hover:border-opacity-60
    ${variants[variant]}
    ${glowEffects[glowIntensity]}
    ${className}
  `

  if (!animated) {
    return <div className={baseClasses}>{children}</div>
  }

  return (
    <motion.div
      className={baseClasses}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{
        borderColor: 'rgba(0, 217, 255, 0.6)',
        transition: { duration: 0.3 },
      }}
    >
      {children}
    </motion.div>
  )
}

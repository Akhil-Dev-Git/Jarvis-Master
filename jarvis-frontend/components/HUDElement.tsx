'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface HUDElementProps {
  label?: string
  value?: string | number
  icon?: React.ReactNode
  variant?: 'primary' | 'secondary' | 'success' | 'warning'
  animated?: boolean
  className?: string
}

/**
 * HUD-style element with data display and animations
 */
export const HUDElement: React.FC<HUDElementProps> = ({
  label,
  value,
  icon,
  variant = 'primary',
  animated = true,
  className = '',
}) => {
  const variantClasses = {
    primary: 'border-neon-red/40 text-neon-red',
    secondary: 'border-neon-red/40 text-neon-red',
    success: 'border-green-500/40 text-green-400',
    warning: 'border-yellow-500/40 text-yellow-400',
  }

  const content = (
    <div className={`
      border-l-4 pl-4 py-3
      ${variantClasses[variant]}
      font-space-mono text-sm
      ${className}
    `}>
      {label && <div className="text-xs opacity-70 uppercase tracking-widest">{label}</div>}
      {icon && <div className="text-xl mb-2">{icon}</div>}
      {value !== undefined && <div className="text-lg font-bold font-orbitron">{value}</div>}
    </div>
  )

  if (!animated) {
    return content
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ x: 4 }}
    >
      {content}
    </motion.div>
  )
}

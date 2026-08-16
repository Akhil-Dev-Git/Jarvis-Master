'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface NeonButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'accent' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  disabled?: boolean
  loading?: boolean
  pulse?: boolean
}

/**
 * Neon-styled button with glow effects
 */
export const NeonButton: React.FC<NeonButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  pulse = false,
}) => {
  const variants = {
    primary: 'border-neon-red text-neon-red hover:shadow-glow-lg hover:border-neon-red',
    secondary: 'border-neon-red text-neon-red hover:shadow-glow hover:text-neon-red',
    accent: 'border-neon-gold text-neon-gold hover:shadow-glow-gold',
    danger: 'border-red-500 text-red-500 hover:shadow-red-glow',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const baseClasses = `
    font-space-mono font-bold
    border-2 rounded-lg
    transition-all duration-300
    cursor-pointer
    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
    ${variants[variant]}
    ${sizes[size]}
    ${className}
  `

  return (
    <motion.button
      className={baseClasses}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      animate={pulse && !disabled ? { textShadow: [
        '0 0 10px rgba(0, 153, 255, 0)',
        '0 0 20px rgba(0, 153, 255, 0.8)',
        '0 0 10px rgba(0, 153, 255, 0)',
      ] } : {}}
      transition={{
        duration: 2,
        repeat: Infinity,
      }}
    >
      {loading ? (
        <span className="inline-block animate-spin">◆</span>
      ) : (
        children
      )}
    </motion.button>
  )
}

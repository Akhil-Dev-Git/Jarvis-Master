'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  color?: 'blue' | 'cyan' | 'gold'
  variant?: 'circle' | 'dots' | 'pulse' | 'ring'
}

/**
 * Futuristic loading spinner component
 */
export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  color = 'cyan',
  variant = 'ring',
}) => {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  }

  const colorMap = {
    blue: 'text-neon-red',
    cyan: 'text-neon-red',
    gold: 'text-neon-gold',
  }

  if (variant === 'circle') {
    return (
      <motion.div
        className={`${sizeMap[size]} ${colorMap[color]} border-4 border-current border-t-transparent rounded-full`}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
    )
  }

  if (variant === 'dots') {
    return (
      <div className={`flex gap-2 ${colorMap[color]}`}>
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            className="w-2 h-2 bg-current rounded-full"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 0.6, delay: i * 0.2, repeat: Infinity }}
          />
        ))}
      </div>
    )
  }

  if (variant === 'pulse') {
    return (
      <motion.div
        className={`${sizeMap[size]} ${colorMap[color]} rounded-full`}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    )
  }

  // ring variant
  return (
    <div className={`${sizeMap[size]} relative`}>
      <motion.div
        className={`absolute inset-0 border-2 ${colorMap[color]} rounded-full`}
        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.div
        className={`absolute inset-0 border-2 ${colorMap[color]} rounded-full`}
        animate={{ rotate: -360, scale: [1.2, 1, 1.2] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </div>
  )
}

'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface AnimatedTextProps {
  text: string
  variant?: 'title' | 'subtitle' | 'body' | 'code'
  delay?: number
  color?: 'blue' | 'cyan' | 'gold' | 'white'
  animate?: boolean
  glitch?: boolean
}

/**
 * Animated text component with various styles and effects
 */
export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  variant = 'body',
  delay = 0,
  color = 'white',
  animate = true,
}) => {
  const variants = {
    title: 'text-5xl font-orbitron font-bold',
    subtitle: 'text-2xl font-orbitron font-semibold',
    body: 'text-lg font-space-mono',
    code: 'text-sm font-space-mono text-neon-red',
  }

  const colors = {
    blue: 'text-neon-red',
    cyan: 'text-neon-red',
    gold: 'text-neon-gold',
    white: 'text-white',
  }

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: delay * i },
    }),
  }

  const child = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  if (!animate) {
    return (
      <div className={`${variants[variant]} ${colors[color]}`}>
        {text}
      </div>
    )
  }

  return (
    <motion.div
      className={`${variants[variant]} ${colors[color]}`}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {text.split('').map((char, idx) => (
        <motion.span key={idx} variants={child}>
          {char}
        </motion.span>
      ))}
    </motion.div>
  )
}

'use client'

import React, { useEffect, useRef } from 'react'

interface CinematicBackgroundProps {
  color?: string
  className?: string
}

export const CinematicBackground: React.FC<CinematicBackgroundProps> = ({
  color = 'rgba(255, 0, 60, 0.4)', // Stark Red
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let width = window.innerWidth
    let height = window.innerHeight

    canvas.width = width
    canvas.height = height

    // Matrix Rain Columns
    const fontSize = 14
    const columns = Math.floor(width / fontSize)
    const drops: number[] = Array(columns).fill(1)

    // Grid properties
    let time = 0

    const draw = () => {
      // Semi-transparent black to create trailing effect
      ctx.fillStyle = 'rgba(10, 14, 39, 0.15)' // Matches dark-bg
      ctx.fillRect(0, 0, width, height)

      // Draw Matrix Rain
      ctx.font = `bold ${fontSize}px "Space Mono", monospace`
      for (let i = 0; i < drops.length; i++) {
        // Random tech characters (hex, binary, or matrix)
        const char = Math.random() > 0.5 ? '1' : '0'
        
        ctx.fillStyle = color
        ctx.fillText(char, i * fontSize, drops[i] * fontSize)

        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i]++
      }

      // Draw Perspective Grid Floor
      ctx.strokeStyle = color.replace('0.4', '0.15') // Fainter lines
      ctx.lineWidth = 1

      const gridYOffset = height * 0.6 // Horizon line
      const perspective = 300

      ctx.beginPath()
      
      // Horizontal lines moving forward
      for (let i = 0; i < 20; i++) {
        const y = gridYOffset + ((i * 30 + time * 20) % 600)
        const scale = perspective / (perspective + y - gridYOffset)
        if (y < height) {
          ctx.moveTo(0, y)
          ctx.lineTo(width, y)
        }
      }

      // Vertical lines spreading out
      const numLines = 30
      const spacing = width / numLines
      for (let i = -numLines; i < numLines * 2; i++) {
        const x1 = i * spacing
        const x2 = width / 2 + (x1 - width / 2) * 3 // Spread at bottom
        
        ctx.moveTo(x1, gridYOffset)
        ctx.lineTo(x2, height)
      }

      ctx.stroke()

      // Radial Vignette Overlay (Dark edges)
      const gradient = ctx.createRadialGradient(
        width / 2, height / 2, height * 0.2,
        width / 2, height / 2, height * 0.8
      )
      gradient.addColorStop(0, 'rgba(0,0,0,0)')
      gradient.addColorStop(1, 'rgba(0,0,0,0.85)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)

      time += 0.05
      animationFrameId = requestAnimationFrame(draw)
    }

    draw()

    const handleResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [color])

  return (
    <canvas
      ref={canvasRef}
      className={`fixed top-0 left-0 w-full h-full pointer-events-none z-0 ${className}`}
    />
  )
}

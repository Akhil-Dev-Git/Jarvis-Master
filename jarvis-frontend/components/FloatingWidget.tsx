'use client'

import React, { useState, useRef, ReactNode } from 'react'
import { motion } from 'framer-motion'

interface FloatingWidgetProps {
  title: string
  children: ReactNode
  onClose?: () => void
  onMinimize?: (minimized: boolean) => void
  isMinimized?: boolean
  x: number
  y: number
  width: number
  height: number
  onPositionChange?: (x: number, y: number) => void
  resizable?: boolean
  onResize?: (width: number, height: number) => void
  loading?: boolean
  error?: boolean
}

/**
 * FloatingWidget - Draggable widget component with Framer Motion
 */
export const FloatingWidget: React.FC<FloatingWidgetProps> = ({
  title,
  children,
  onClose,
  onMinimize,
  isMinimized = false,
  x,
  y,
  width,
  height,
  onPositionChange,
  resizable = true,
  onResize,
  loading = false,
  error = false,
}) => {
  const [isDragging, setIsDragging] = useState(false)
  const widgetRef = useRef<HTMLDivElement>(null)
  const resizeRef = useRef<HTMLDivElement>(null)

  const handleDragEnd = (_event: any, info: any) => {
    setIsDragging(false)
    onPositionChange?.(Math.round(info.point.x), Math.round(info.point.y))
  }

  const handleResizeStart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    const startX = e.clientX
    const startY = e.clientY
    const startWidth = width
    const startHeight = height

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startX
      const deltaY = moveEvent.clientY - startY

      const newWidth = Math.max(200, startWidth + deltaX)
      const newHeight = Math.max(150, startHeight + deltaY)

      onResize?.(newWidth, newHeight)
    }

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }

  if (isMinimized) {
    return (
      <motion.div
        ref={widgetRef}
        drag
        dragElastic={0.2}
        dragMomentum={false}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={handleDragEnd}
        initial={{ x, y }}
        animate={{ x, y }}
        className="fixed z-50 cursor-grab active:cursor-grabbing"
      >
        <div className="bg-dark-panel/90 border border-neon-red/30 rounded-lg px-4 py-2 backdrop-blur-xl hover:border-neon-red/60 transition-colors animate-nano-build">
          <button
            onClick={() => onMinimize?.(false)}
            className="text-neon-red text-xs font-space-mono hover:text-neon-red transition-colors"
          >
            {title}
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      ref={widgetRef}
      drag
      dragElastic={0.2}
      dragMomentum={false}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={handleDragEnd}
      initial={{ x, y, opacity: 0, scale: 0.9 }}
      animate={{ x, y, opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed z-50"
      style={{ width, height }}
    >
      <div
        className={`
          w-full h-full flex flex-col
          bg-dark-panel/80 border rounded-xl backdrop-blur-xl
          transition-all duration-300 animate-nano-build
          ${isDragging ? 'border-neon-red/60 shadow-glow-lg' : 'border-neon-red/20'}
          ${error ? 'border-red-500/40' : ''}
          ${loading ? 'opacity-70' : ''}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-neon-red/10 bg-gradient-to-r from-neon-red/10 to-transparent">
          <h3 className="text-sm font-orbitron font-bold text-neon-red truncate">
            {title}
          </h3>

          <div className="flex items-center gap-2">
            {loading && (
              <div className="text-neon-red text-xs animate-spin">◆</div>
            )}

            {error && (
              <div className="text-red-500 text-xs font-bold">!</div>
            )}

            {/* Minimize button */}
            <button
              onClick={() => onMinimize?.(true)}
              className="text-xs text-neon-red hover:text-neon-red transition-colors p-1 hover:bg-neon-red/10 rounded"
              title="Minimize"
            >
              −
            </button>

            {/* Close button */}
            {onClose && (
              <button
                onClick={onClose}
                className="text-xs text-neon-red hover:text-red-500 transition-colors p-1 hover:bg-red-500/10 rounded"
                title="Close"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="text-2xl animate-spin text-neon-red mb-2">◆</div>
                <p className="text-xs text-neon-red/60 font-space-mono">
                  Loading data...
                </p>
              </div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <p className="text-sm text-red-500 font-space-mono mb-2">
                  Error loading data
                </p>
                <p className="text-xs text-red-500/60">Please try again later</p>
              </div>
            </div>
          ) : (
            children
          )}
        </div>

        {/* Resize handle */}
        {resizable && !loading && (
          <div
            ref={resizeRef}
            onMouseDown={handleResizeStart}
            className="absolute bottom-0 right-0 w-4 h-4 bg-neon-red/20 hover:bg-neon-red/40 cursor-se-resize rounded-tl transition-colors"
            title="Resize"
          />
        )}
      </div>
    </motion.div>
  )
}

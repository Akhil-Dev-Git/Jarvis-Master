import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export const IronManHUD: React.FC<{ theme?: 'red' | 'cyan' }> = ({ theme = 'red' }) => {
  const [activeSegment, setActiveSegment] = useState<number | null>(null)
  
  const color = theme === 'red' ? '#ff003c' : '#00d9ff'
  const filterGlow = `drop-shadow(0 0 8px ${color})`

  // Radial menu segments
  const segments = [
    { label: 'Computer', rotate: -60 },
    { label: 'Network', rotate: -30 },
    { label: 'Control Panel', rotate: 0 },
    { label: 'Game Booster', rotate: 30 },
    { label: 'THESIS', rotate: 60 },
    { label: 'Settings', rotate: 90 },
    { label: 'Music', rotate: 120 },
    { label: 'Movies', rotate: 150 },
    { label: 'Downloads', rotate: 180 },
    { label: 'Documents', rotate: 210 },
  ]

  return (
    <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
      {/* Central Robot Wireframe Graphic (Mix blend screen to remove black bg) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.85, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute w-[800px] h-[800px] pointer-events-none z-0"
        style={{ mixBlendMode: 'screen' }}
      >
        <img
          src="/iron_man_wireframe.jpg"
          alt="HUD Avatar"
          className={`w-full h-full object-contain ${theme === 'cyan' ? 'hue-rotate-180' : ''}`}
        />
      </motion.div>

      {/* Target Reticle Over the eye */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        className="absolute z-10 w-24 h-24 ml-[120px] mb-[200px]"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-70" style={{ filter: filterGlow }}>
          <circle cx="50" cy="50" r="40" fill="none" stroke={color} strokeWidth="1" strokeDasharray="5,15" />
          <circle cx="50" cy="50" r="48" fill="none" stroke={color} strokeWidth="0.5" strokeDasharray="2,4" />
          <path d="M 50 0 L 50 20 M 50 80 L 50 100 M 0 50 L 20 50 M 80 50 L 100 50" stroke={color} strokeWidth="1" />
        </svg>
      </motion.div>

      {/* Chest Arc Reactor Radial Menu */}
      <div className="absolute z-20 mt-[240px] pointer-events-auto">
        <div className="relative w-96 h-96 flex items-center justify-center group">
          
          {/* Inner Glowing Core */}
          <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-16 h-16 rounded-full blur-md"
            style={{ backgroundColor: color }}
          />
          <div className="absolute w-10 h-10 bg-white rounded-full blur-sm" />

          {/* Concentric Rings */}
          <svg viewBox="0 0 200 200" className="absolute w-full h-full pointer-events-none opacity-80">
            <motion.circle cx="100" cy="100" r="30" fill="none" stroke={color} strokeWidth="2" strokeDasharray="10,4" 
              animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} style={{ transformOrigin: 'center' }} />
            <motion.circle cx="100" cy="100" r="45" fill="none" stroke={color} strokeWidth="1" strokeDasharray="2,6" 
              animate={{ rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }} style={{ transformOrigin: 'center' }} />
            <circle cx="100" cy="100" r="60" fill="none" stroke={color} strokeWidth="1" strokeOpacity="0.3" />
          </svg>

          {/* Radial Buttons */}
          <div className="absolute inset-0">
            {segments.map((segment, idx) => {
              const isHovered = activeSegment === idx;
              return (
                <div 
                  key={idx}
                  className="absolute top-1/2 left-1/2 -mt-4"
                  style={{ 
                    transform: `rotate(${segment.rotate}deg) translateX(120px)`,
                    transformOrigin: '0 50%',
                  }}
                  onMouseEnter={() => setActiveSegment(idx)}
                  onMouseLeave={() => setActiveSegment(null)}
                >
                  <div 
                    className="relative px-6 py-1 cursor-pointer transition-all duration-200"
                    style={{ 
                      transform: `rotate(${-segment.rotate}deg)`, // Keep text upright? Wait, the image shows them angled.
                    }}
                  >
                    {/* Background plate */}
                    <div className={`absolute inset-0 border border-[${color}] bg-black/40 backdrop-blur-sm skew-x-[-15deg] transition-all duration-300 ${isHovered ? 'opacity-100 scale-110' : 'opacity-40'}`}
                         style={{ borderColor: color, boxShadow: isHovered ? `0 0 10px ${color}` : 'none' }}
                    />
                    
                    {/* Text */}
                    <span 
                      className="relative z-10 font-orbitron text-[10px] tracking-widest whitespace-nowrap transition-all"
                      style={{ color: isHovered ? '#fff' : color, textShadow: isHovered ? `0 0 5px ${color}` : 'none' }}
                    >
                      {segment.label.toUpperCase()}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

        </div>
      </div>
    </div>
  )
}

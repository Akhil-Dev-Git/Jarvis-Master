'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { SideNav } from '@/components/SideNav'
import { AvatarWidget } from '@/components/widgets/AvatarWidget'
import { IronManHUD } from '@/components/widgets/IronManHUD'
import { LeftTelemetryPanel } from '@/components/widgets/LeftTelemetryPanel'
import { RightUtilityPanel } from '@/components/widgets/RightUtilityPanel'
import { HUDHeader } from '@/components/widgets/HUDHeader'

/**
 * Dashboard - Ultra Detailed Iron Man HUD Redesign
 */
export const Dashboard: React.FC = () => {
  const [mounted, setMounted] = useState(false)
  const [theme, setTheme] = useState<'red' | 'cyan'>('red')

  // Initialize dashboard
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <main className={`w-screen h-screen ${theme === 'red' ? 'bg-black' : 'bg-slate-950'} overflow-hidden relative transition-colors duration-1000`}>
      {/* Background grid texture */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
        backgroundImage: `linear-gradient(to right, ${theme === 'red' ? '#ff003c' : '#00d9ff'} 1px, transparent 1px), linear-gradient(to bottom, ${theme === 'red' ? '#ff003c' : '#00d9ff'} 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }} />

      {/* Top HUD Visor Header */}
      <HUDHeader theme={theme} />

      {/* Central Hologram & Menu */}
      <div className="absolute inset-0 z-0">
         <IronManHUD theme={theme} />
      </div>

      {/* Left Data Telemetry */}
      <div className="absolute inset-0 z-10 pointer-events-none">
         <LeftTelemetryPanel theme={theme} />
      </div>

      {/* Right Data Telemetry */}
      <div className="absolute inset-0 z-10 pointer-events-none">
         <RightUtilityPanel theme={theme} />
      </div>

      {/* Side Navigation Menus */}
      <SideNav theme={theme} side="left" />
      <SideNav theme={theme} side="right" />

      {/* Fixed Assistant Terminal / Avatar Widget 
          Moved to Bottom Right corner to act as a command terminal without blocking the HUD
      */}
      <div className={`absolute bottom-6 right-20 z-40 w-[380px] h-[340px] bg-black/60 border ${theme === 'red' ? 'border-neon-red/50 shadow-[0_0_25px_rgba(255,0,60,0.3)]' : 'border-neon-cyan/50 shadow-[0_0_25px_rgba(0,217,255,0.3)]'} rounded-tl-3xl overflow-hidden backdrop-blur-xl flex flex-col transition-colors duration-1000`}>
        {/* Terminal Header */}
        <div className={`px-4 py-2 bg-gradient-to-r ${theme === 'red' ? 'from-neon-red/30 to-transparent border-neon-red/50 text-neon-red' : 'from-neon-cyan/30 to-transparent border-neon-cyan/50 text-neon-cyan'} border-b flex items-center justify-between`}>
          <span className="font-orbitron font-bold text-[10px] tracking-widest uppercase">J.A.R.V.I.S. Uplink</span>
          <div className="flex gap-2">
            <span className={`w-2 h-2 rounded-full animate-pulse ${theme === 'red' ? 'bg-neon-red' : 'bg-neon-cyan'}`} />
          </div>
        </div>
        
        {/* Widget Content */}
        <div className="flex-1 p-2 overflow-hidden relative">
          <AvatarWidget />
        </div>
      </div>

      {/* Bottom Visor Frame Overlay */}
      <svg className="absolute bottom-0 left-0 w-full h-16 pointer-events-none opacity-50 z-50" preserveAspectRatio="none">
         <path d="M 0 100% L 100% 100% L 100% 40 L calc(50% + 300px) 40 L 50% 0 L calc(50% - 300px) 40 L 0 40 Z" fill="rgba(0,0,0,0.8)" stroke={theme === 'red' ? '#ff003c' : '#00d9ff'} strokeWidth="2" />
      </svg>
      
      {/* Theme Toggle Hidden Button in Bottom Left corner */}
      <button
        onClick={() => setTheme(theme === 'cyan' ? 'red' : 'cyan')}
        className="absolute bottom-4 left-20 z-50 text-[8px] font-orbitron tracking-widest uppercase opacity-20 hover:opacity-100 transition-opacity"
        style={{ color: theme === 'red' ? '#ff003c' : '#00d9ff' }}
      >
        [ ENGAGE {theme === 'cyan' ? 'FRIDAY' : 'JARVIS'} ]
      </button>

    </main>
  )
}

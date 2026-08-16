import React, { useState, useEffect } from 'react'

export const HUDHeader: React.FC<{ theme?: 'red' | 'cyan' }> = ({ theme = 'red' }) => {
  const [time, setTime] = useState(new Date())
  
  const color = theme === 'red' ? '#ff003c' : '#00d9ff'
  const textColor = theme === 'red' ? 'text-neon-red' : 'text-neon-cyan'
  const bgColor = theme === 'red' ? 'bg-neon-red' : 'bg-neon-cyan'

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const hours = time.getHours().toString().padStart(2, '0')
  const minutes = time.getMinutes().toString().padStart(2, '0')
  const seconds = time.getSeconds().toString().padStart(2, '0')
  const ampm = time.getHours() >= 12 ? 'PM' : 'AM'
  const dateStr = time.toLocaleDateString('en-US', { day: '2-digit', month: 'short' }).toUpperCase()

  return (
    <div className={`absolute top-0 left-0 right-0 h-24 pointer-events-none z-50 flex justify-between items-start ${textColor}`}>
      
      {/* Top Angled Visor Border - SVG */}
      <svg className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-50" preserveAspectRatio="none">
         <path d="M 0 0 L 100% 0 L 100% 20 L calc(50% + 200px) 20 L 50% 60 L calc(50% - 200px) 20 L 0 20 Z" fill="rgba(0,0,0,0.8)" stroke={color} strokeWidth="2" />
      </svg>

      {/* Left Area - Clock */}
      <div className="relative pl-12 pt-6 flex items-baseline gap-2 font-orbitron">
         <div className="text-4xl font-bold tracking-widest" style={{ textShadow: `0 0 10px ${color}` }}>
            {hours}:{minutes}<span className="text-2xl">:{seconds}</span>
         </div>
         <div className="text-sm font-bold opacity-80">{ampm}</div>
         <div className="flex flex-col ml-4">
            <div className={`h-1 w-16 mb-1 ${bgColor} shadow-[0_0_8px_currentColor]`} />
            <div className="text-[10px] tracking-widest">STANDARD TIME</div>
            <div className="text-xl font-bold mt-1 opacity-70">{dateStr}</div>
         </div>
      </div>

      {/* Right Area - System Status / Recycle Bin */}
      <div className="relative pr-12 pt-6 flex flex-col items-end gap-1 font-space-mono text-[10px]">
         <div className="flex gap-4">
            <div className="border border-white/20 p-1 px-3 bg-black/40 backdrop-blur-md flex items-center gap-2">
               <span className="uppercase tracking-widest">STATUS</span>
               <div className={`w-2 h-2 ${bgColor} rounded-full animate-pulse`} />
               <span className="font-bold">ACTIVE</span>
            </div>
            <div className="border border-white/20 p-1 px-3 bg-black/40 backdrop-blur-md">
               <span className="uppercase tracking-widest text-white/50">RECYCLE BIN</span>
               <div className="flex justify-between items-center mt-1">
                 <span className="font-bold">2 ITEMS</span>
                 <span>16.4 KB</span>
               </div>
            </div>
         </div>
      </div>
      
    </div>
  )
}

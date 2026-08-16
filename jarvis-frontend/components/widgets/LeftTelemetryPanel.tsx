import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export const LeftTelemetryPanel: React.FC<{ theme?: 'red' | 'cyan' }> = ({ theme = 'red' }) => {
  const [ramUsage, setRamUsage] = useState(43)
  const [cpuUsage, setCpuUsage] = useState(10)
  
  const color = theme === 'red' ? '#ff003c' : '#00d9ff'
  const textColor = theme === 'red' ? 'text-neon-red' : 'text-neon-cyan'

  // Simulate changing stats
  useEffect(() => {
    const interval = setInterval(() => {
      setRamUsage(prev => Math.min(100, Math.max(0, prev + (Math.random() * 10 - 5))))
      setCpuUsage(prev => Math.min(100, Math.max(0, prev + (Math.random() * 20 - 10))))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`absolute left-20 top-32 w-80 h-full pointer-events-none flex flex-col gap-8 ${textColor} font-space-mono text-[10px]`}>
      
      {/* RAM Section */}
      <div className="relative border border-white/10 bg-black/40 p-4 backdrop-blur-md rounded-br-3xl">
        <div className="absolute -top-3 left-2 px-2 bg-black text-xs font-orbitron tracking-widest">[RAM]</div>
        
        <div className="flex items-center gap-4 mt-2">
          {/* Circular RAM Gauge */}
          <div className="relative w-16 h-16">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
              <circle cx="50" cy="50" r="45" fill="none" stroke={color} strokeWidth="8" 
                strokeDasharray={`${ramUsage * 2.82} 282`} transition="all 0.5s ease" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-bold text-xs">
              {Math.round(ramUsage)}%
            </div>
          </div>

          {/* RAM Line Graph */}
          <div className="flex-1 h-16 border border-white/10 relative overflow-hidden">
             {/* Grid lines */}
             <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:8px_8px]" />
             
             {/* Simulated graph line */}
             <svg viewBox="0 0 100 40" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                <motion.polyline 
                  points="0,30 10,25 20,35 30,10 40,20 50,15 60,30 70,10 80,25 90,5 100,20" 
                  fill="none" 
                  stroke={color} 
                  strokeWidth="1.5"
                  animate={{ transform: ['translateX(0%)', 'translateX(-20%)'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
             </svg>
          </div>
        </div>

        {/* C: Drive Storage Bar */}
        <div className="mt-4 flex items-center gap-2">
          <span className="font-orbitron font-bold">C:</span>
          <div className="flex-1 h-2 bg-white/10 relative">
            <div className="absolute left-0 top-0 h-full transition-all duration-1000" style={{ width: '66%', backgroundColor: color }} />
            {/* Tick marks */}
            <div className="absolute inset-0 flex justify-between px-1">
               {[...Array(10)].map((_, i) => <div key={i} className="w-[1px] h-full bg-black/50" />)}
            </div>
          </div>
          <span>66%</span>
        </div>
      </div>

      {/* CPU Section */}
      <div className="relative flex gap-4">
        {/* Decorative CPU Arch */}
        <div className="w-24 h-24 relative">
           <svg viewBox="0 0 100 100" className="w-full h-full">
              <path d="M 50 10 A 40 40 0 0 1 90 50" fill="none" stroke={color} strokeWidth="4" />
              <path d="M 40 20 A 30 30 0 0 1 80 60" fill="none" stroke={color} strokeWidth="2" strokeDasharray="4,2" />
              <text x="10" y="80" fill={color} className="text-xs font-orbitron font-bold">CPU</text>
           </svg>
           <div className="absolute bottom-6 left-12 text-sm font-bold">{Math.round(cpuUsage)}%</div>
        </div>

        {/* CPU Stats block */}
        <div className="flex-1 flex flex-col justify-end pb-4 gap-1 border-b border-white/20">
          <div className="flex justify-between uppercase">
            <span>Core Temp</span>
            <span>42.0 °C</span>
          </div>
          <div className="flex justify-between uppercase">
            <span>Clock</span>
            <span>2200 MHz</span>
          </div>
          {/* Animated CPU bars */}
          <div className="flex items-end h-8 gap-1 mt-2">
             {[...Array(15)].map((_, i) => (
                <motion.div key={i} className="flex-1" style={{ backgroundColor: color }}
                  animate={{ height: [`${Math.random() * 100}%`, `${Math.random() * 100}%`] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatType: 'mirror' }}
                />
             ))}
          </div>
        </div>
      </div>

      {/* Network Traffic Section */}
      <div className="relative border-l-2 border-white/20 pl-4 py-2 mt-4">
         <div className="absolute -left-1.5 top-0 w-3 h-3 bg-black border-2 border-[color]" style={{ borderColor: color }} />
         <div className="absolute -left-1.5 bottom-0 w-3 h-3 bg-black border-2 border-[color]" style={{ borderColor: color }} />
         
         <div className="flex justify-between items-end">
            <div className="flex flex-col gap-1">
               <span className="font-orbitron font-bold">LAN / WAN</span>
               <span>DN: 28 k</span>
               <span>UP: 10 k</span>
            </div>
            
            <div className="w-40 h-12 border border-white/10 relative overflow-hidden bg-white/5">
              <svg viewBox="0 0 100 40" className="absolute inset-0 w-full h-full opacity-60" preserveAspectRatio="none">
                 {/* Fill graph */}
                 <motion.polygon 
                   points="0,40 0,30 10,20 20,35 30,15 40,25 50,10 60,30 70,5 80,25 90,10 100,20 100,40" 
                   fill={color}
                   animate={{ transform: ['translateX(0%)', 'translateX(-10%)'] }}
                   transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                 />
              </svg>
            </div>
         </div>
      </div>

    </div>
  )
}

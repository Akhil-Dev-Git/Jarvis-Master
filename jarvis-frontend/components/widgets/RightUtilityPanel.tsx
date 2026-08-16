import React, { useState } from 'react'
import { motion } from 'framer-motion'

export const RightUtilityPanel: React.FC<{ theme?: 'red' | 'cyan' }> = ({ theme = 'red' }) => {
  const color = theme === 'red' ? '#ff003c' : '#00d9ff'
  const textColor = theme === 'red' ? 'text-neon-red' : 'text-neon-cyan'

  return (
    <div className={`absolute right-20 top-32 w-80 h-full pointer-events-none flex flex-col gap-8 ${textColor} font-space-mono text-[10px]`}>
      
      {/* Battery & Status Section */}
      <div className="flex justify-end items-center gap-4 border-b border-white/20 pb-2">
         <div className="flex flex-col text-right">
            <span className="uppercase tracking-widest text-[8px] opacity-70">BATTERY</span>
            <span className="font-orbitron font-bold text-sm">100%</span>
            <span className="uppercase text-[8px]">AC LINE</span>
         </div>
         {/* Battery Icon */}
         <div className="w-12 h-6 border-2 border-[color] p-0.5 relative" style={{ borderColor: color }}>
            <div className="w-full h-full bg-[color]" style={{ backgroundColor: color }} />
            <div className="absolute -right-1.5 top-1.5 w-1 h-2 bg-[color]" style={{ backgroundColor: color }} />
         </div>
      </div>

      {/* Weather & Camera Feed Simulator */}
      <div className="relative w-full aspect-video border border-white/20 bg-black/40 backdrop-blur-sm p-1">
         {/* Corner crosshairs */}
         <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2" style={{ borderColor: color }} />
         <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2" style={{ borderColor: color }} />
         <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2" style={{ borderColor: color }} />
         <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2" style={{ borderColor: color }} />

         {/* Inner Feed */}
         <div className="w-full h-full border border-white/10 relative overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1)_0%,transparent_100%)]">
            <div className="absolute top-2 left-2 text-white font-orbitron font-bold drop-shadow-md">10:19</div>
            <div className="absolute bottom-2 right-2 text-white/80 font-orbitron uppercase tracking-widest drop-shadow-md text-[8px]">Partly Cloudy</div>
            
            {/* Fake 3D wireframe spinning inside the feed */}
            <motion.div 
               animate={{ rotateY: 360, rotateX: 360 }}
               transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
               className="absolute top-1/2 left-1/2 w-16 h-16 -ml-8 -mt-8 border border-[color] opacity-50"
               style={{ borderColor: color, transformStyle: 'preserve-3d' }}
            >
               <div className="w-full h-full border border-[color] rotate-45 absolute top-0 left-0" style={{ borderColor: color }} />
            </motion.div>
         </div>
      </div>

      {/* Media Player Section */}
      <div className="border border-white/10 bg-black/40 backdrop-blur-md p-3 relative rounded-bl-3xl">
         <div className="absolute -top-3 right-2 px-2 bg-black text-xs font-orbitron tracking-widest">[MEDIA]</div>
         
         {/* Spectrum analyzer */}
         <div className="w-full h-10 border border-white/10 mb-2 flex items-end gap-0.5 px-1 pb-1">
            {[...Array(24)].map((_, i) => (
               <motion.div key={i} className="flex-1" style={{ backgroundColor: color }}
                 animate={{ height: [`${Math.random() * 80 + 10}%`, `${Math.random() * 80 + 10}%`] }}
                 transition={{ duration: 0.3, repeat: Infinity, repeatType: 'mirror' }}
               />
            ))}
         </div>

         {/* Controls */}
         <div className="flex justify-between items-center bg-white/5 p-1 px-2 border border-white/10">
            <div className="flex gap-2">
               {/* Play/Pause/Skip buttons drawn with borders */}
               <div className="w-4 h-4 border border-[color] flex items-center justify-center cursor-pointer pointer-events-auto hover:bg-white/10" style={{ borderColor: color }}>◁</div>
               <div className="w-4 h-4 border border-[color] flex items-center justify-center cursor-pointer pointer-events-auto hover:bg-white/10" style={{ borderColor: color }}>▷</div>
               <div className="w-4 h-4 border border-[color] flex items-center justify-center cursor-pointer pointer-events-auto hover:bg-white/10" style={{ borderColor: color }}>▢</div>
            </div>
            <div className="font-orbitron truncate w-32 text-right">01. MARS - WINAMP</div>
         </div>
      </div>

      {/* E: Drive Storage Bar */}
      <div className="mt-2 flex items-center gap-2">
         <span className="font-orbitron font-bold">E:</span>
         <div className="flex-1 h-2 bg-white/10 relative">
            <div className="absolute left-0 top-0 h-full transition-all duration-1000" style={{ width: '88%', backgroundColor: color }} />
            <div className="absolute inset-0 flex justify-between px-1">
               {[...Array(10)].map((_, i) => <div key={i} className="w-[1px] h-full bg-black/50" />)}
            </div>
         </div>
         <span>88%</span>
      </div>

    </div>
  )
}

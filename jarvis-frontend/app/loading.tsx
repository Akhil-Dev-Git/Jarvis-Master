import React from 'react';

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-dark-bg overflow-hidden relative">
      {/* Central HUD Array */}
      <div className="relative w-[500px] h-[500px] flex items-center justify-center">
        
        {/* Outer Crosshairs */}
        <div className="absolute inset-0 border border-neon-red/10 rounded-full animate-pulse-glow" />
        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-neon-red/20" />
        <div className="absolute left-0 right-0 top-1/2 h-px bg-neon-red/20" />
        
        {/* Outer Tick Ring */}
        <svg className="absolute inset-0 w-full h-full animate-spin-reverse-slow" viewBox="0 0 100 100">
          <circle 
            cx="50" cy="50" r="48" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="0.5" 
            strokeDasharray="2, 6" 
            className="text-neon-red opacity-60"
          />
        </svg>

        {/* Thick Segmented Ring */}
        <svg className="absolute w-[400px] h-[400px] animate-spin-slow" viewBox="0 0 100 100">
          <circle 
            cx="50" cy="50" r="45" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="4" 
            strokeDasharray="40, 20" 
            className="text-neon-red opacity-80"
          />
          <circle 
            cx="50" cy="50" r="40" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1" 
            strokeDasharray="5, 15" 
            className="text-neon-red opacity-40"
          />
        </svg>

        {/* Fast Inner Core Ring */}
        <svg className="absolute w-[250px] h-[250px] animate-spin-fast" viewBox="0 0 100 100">
          <circle 
            cx="50" cy="50" r="45" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="8" 
            strokeDasharray="10, 5" 
            className="text-neon-red opacity-90 shadow-glow-red"
          />
        </svg>

        {/* Absolute Center Glowing Core */}
        <div className="absolute w-20 h-20 bg-neon-red rounded-full opacity-30 animate-pulse" />
        <div className="absolute w-12 h-12 bg-neon-red rounded-full shadow-glow-red-lg animate-flicker" />
        <div className="absolute w-4 h-4 bg-white rounded-full opacity-90" />

      </div>

      <div className="mt-12 text-neon-red font-orbitron tracking-[0.5em] animate-pulse glow-red text-xl uppercase">
        INITIALIZING CORE SYSTEMS...
      </div>
    </div>
  );
}

import React from 'react'
interface ArcReactorProps {
  theme: 'cyan' | 'red'
}

export const ArcReactor: React.FC<ArcReactorProps> = ({ theme }) => {
  const isRed = theme === 'red'
  
  const mainColor = isRed ? '#ff003c' : '#00d9ff'
  const secondaryColor = isRed ? '#aa0000' : '#0099ff'

  // SVG parameters
  const size = 600
  const center = size / 2

  // Generate ticks for the segmented rings
  const outerTicks = Array.from({ length: 60 }).map((_, i) => {
    const angle = (i * 360) / 60
    const isMajor = i % 5 === 0
    return (
      <line
        key={`outer-${i}`}
        x1={center}
        y1={center - 240}
        x2={center}
        y2={center - (isMajor ? 260 : 250)}
        stroke={mainColor}
        strokeWidth={isMajor ? 3 : 1}
        transform={`rotate(${angle} ${center} ${center})`}
        opacity={isMajor ? 0.8 : 0.4}
      />
    )
  })

  const innerDashes = Array.from({ length: 36 }).map((_, i) => {
    const angle = (i * 360) / 36
    return (
      <line
        key={`inner-${i}`}
        x1={center}
        y1={center - 150}
        x2={center}
        y2={center - 180}
        stroke={secondaryColor}
        strokeWidth={6}
        transform={`rotate(${angle} ${center} ${center})`}
        opacity={0.6}
      />
    )
  })

  return (
    <div className={`relative flex items-center justify-center w-[${size}px] h-[${size}px] hud-overlay`}>
      {/* Background radial glow */}
      <div 
        className="absolute rounded-full pointer-events-none animate-pulse-glow"
        style={{
          width: '300px',
          height: '300px',
          background: `radial-gradient(circle, ${isRed ? 'rgba(255,0,60,0.3)' : 'rgba(0,217,255,0.3)'} 0%, transparent 70%)`,
        }}
      />
      
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="pointer-events-none drop-shadow-2xl">
        {/* Glow Filters */}
        <defs>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Slow rotating outermost ring */}
        <g className="animate-spin-slow origin-center">
          <circle cx={center} cy={center} r={280} fill="none" stroke={secondaryColor} strokeWidth="1" strokeDasharray="10 20" opacity="0.3" />
          <circle cx={center} cy={center} r={270} fill="none" stroke={mainColor} strokeWidth="2" strokeDasharray="150 50" opacity="0.5" filter="url(#glow)" />
        </g>

        {/* Outer tick marks */}
        <g className="origin-center animate-spin-reverse-slow">
          {outerTicks}
        </g>

        {/* Inner rotating dashed ring */}
        <g className="animate-spin-fast origin-center">
          {innerDashes}
          <circle cx={center} cy={center} r={180} fill="none" stroke={mainColor} strokeWidth="2" opacity="0.8" />
          <circle cx={center} cy={center} r={150} fill="none" stroke={mainColor} strokeWidth="2" opacity="0.8" />
        </g>

        {/* Inner solid core boundaries */}
        <circle cx={center} cy={center} r={120} fill="none" stroke={secondaryColor} strokeWidth="4" opacity="0.6" />
        
        {/* Center triangle (Arc reactor core) */}
        <g className="animate-pulse-glow origin-center">
          <polygon 
            points={`${center},${center + 60} ${center - 55},${center - 35} ${center + 55},${center - 35}`} 
            fill="none" 
            stroke={mainColor} 
            strokeWidth="5" 
            filter="url(#glow)"
          />
          <polygon 
            points={`${center},${center + 50} ${center - 45},${center - 25} ${center + 45},${center - 25}`} 
            fill={mainColor} 
            opacity="0.3"
          />
          
          <circle cx={center} cy={center} r={30} fill="none" stroke={mainColor} strokeWidth="2" />
          <circle cx={center} cy={center} r={15} fill={mainColor} opacity="0.8" filter="url(#glow)" />
        </g>

        {/* Iron Man Helmet Wireframe Overlay - Only visible if red (FRIDAY) or generally */}
        {isRed && (
          <g className="origin-center opacity-70 animate-flicker">
            {/* Very abstract wireframe paths representing Iron Man helmet */}
            <path d={`M ${center-60} ${center-100} Q ${center} ${center-130} ${center+60} ${center-100} L ${center+70} ${center+20} L ${center+30} ${center+80} L ${center-30} ${center+80} L ${center-70} ${center+20} Z`} fill="none" stroke={mainColor} strokeWidth="2" strokeDasharray="4 2" />
            {/* Eyes */}
            <polygon points={`${center-45},${center-30} ${center-15},${center-20} ${center-20},${center-10} ${center-45},${center-15}`} fill={mainColor} opacity="0.9" filter="url(#glow)"/>
            <polygon points={`${center+45},${center-30} ${center+15},${center-20} ${center+20},${center-10} ${center+45},${center-15}`} fill={mainColor} opacity="0.9" filter="url(#glow)"/>
          </g>
        )}
      </svg>
      
      {/* Target Crosshairs / Corners */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute top-10 left-10 w-16 h-16 border-t-4 border-l-4 ${isRed ? 'border-neon-red' : 'border-neon-cyan'} opacity-50`} />
        <div className={`absolute top-10 right-10 w-16 h-16 border-t-4 border-r-4 ${isRed ? 'border-neon-red' : 'border-neon-cyan'} opacity-50`} />
        <div className={`absolute bottom-10 left-10 w-16 h-16 border-b-4 border-l-4 ${isRed ? 'border-neon-red' : 'border-neon-cyan'} opacity-50`} />
        <div className={`absolute bottom-10 right-10 w-16 h-16 border-b-4 border-r-4 ${isRed ? 'border-neon-red' : 'border-neon-cyan'} opacity-50`} />
      </div>
    </div>
  )
}

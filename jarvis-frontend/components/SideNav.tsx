import React from 'react'

interface SideNavProps {
  theme: 'cyan' | 'red'
  side: 'left' | 'right'
}

export const SideNav: React.FC<SideNavProps> = ({ theme, side }) => {
  const isRed = theme === 'red'
  const colorClass = isRed ? 'text-neon-red border-neon-red' : 'text-neon-cyan border-neon-cyan'
  const hoverClass = isRed ? 'hover:bg-neon-red/20' : 'hover:bg-neon-cyan/20'
  
  const leftTabs = ['Maintenance', 'General', 'Visual Tools']
  const rightTabs = ['Office Tools', 'Multimedia', 'Links', 'INFO']

  const tabs = side === 'left' ? leftTabs : rightTabs

  const handleTabClick = (tab: string) => {
    // Dispatch a custom event that AvatarWidget can listen to
    window.dispatchEvent(
      new CustomEvent('jarvis-command', { detail: `module:${tab}` })
    )
  }

  return (
    <div className={`fixed top-1/4 ${side === 'left' ? 'left-0' : 'right-0'} z-40 flex flex-col gap-2`}>
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => handleTabClick(tab)}
          className={`
            relative flex items-center justify-center px-2 py-4
            bg-dark-panel/80 backdrop-blur-sm
            border-y border-${side === 'left' ? 'r' : 'l'} ${colorClass}
            ${hoverClass} transition-all duration-300
            ${side === 'left' ? 'rounded-r-lg' : 'rounded-l-lg'}
            font-orbitron text-xs font-bold tracking-widest
            writing-vertical transform
          `}
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}

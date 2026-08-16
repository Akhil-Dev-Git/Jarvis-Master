'use client'

import React, { useState } from 'react'

interface Command {
  id: string
  label: string
  icon: string
  action: () => void
}

/**
 * QuickCommandsWidget - Voice command shortcuts
 */
export const QuickCommandsWidget: React.FC = () => {
  const [lastExecuted, setLastExecuted] = useState<string | null>(null)

  const commands: Command[] = [
    {
      id: 'weather',
      label: 'Weather Report',
      icon: '🌦️',
      action: () => {
        setLastExecuted('weather')
        console.log('Executing: Weather Report')
      },
    },
    {
      id: 'calendar',
      label: 'Show Calendar',
      icon: '📅',
      action: () => {
        setLastExecuted('calendar')
        console.log('Executing: Show Calendar')
      },
    },
    {
      id: 'music',
      label: 'Play Music',
      icon: '🎵',
      action: () => {
        setLastExecuted('music')
        console.log('Executing: Play Music')
      },
    },
    {
      id: 'lights',
      label: 'Control Lights',
      icon: '💡',
      action: () => {
        setLastExecuted('lights')
        console.log('Executing: Control Lights')
      },
    },
    {
      id: 'timer',
      label: 'Set Timer',
      icon: '⏱️',
      action: () => {
        setLastExecuted('timer')
        console.log('Executing: Set Timer')
      },
    },
    {
      id: 'reminder',
      label: 'Add Reminder',
      icon: '📝',
      action: () => {
        setLastExecuted('reminder')
        console.log('Executing: Add Reminder')
      },
    },
  ]

  const handleCommandClick = (command: Command) => {
    command.action()
    setTimeout(() => setLastExecuted(null), 2000)
  }

  return (
    <div className="space-y-4">
      {/* Status */}
      {lastExecuted && (
        <div className="p-3 bg-green-500/20 border border-green-500/40 rounded text-sm text-green-400 font-space-mono text-center animate-pulse">
          ✓ Command executed
        </div>
      )}

      {/* Voice control hint */}
      <div className="p-3 bg-neon-red/10 border border-neon-red/20 rounded text-xs text-neon-red/60 font-space-mono text-center">
        Say "Hey J.A.R.V.I.S." to activate voice mode
      </div>

      {/* Commands grid */}
      <div className="grid grid-cols-2 gap-3">
        {commands.map((command) => (
          <button
            key={command.id}
            onClick={() => handleCommandClick(command)}
            className={`
              flex flex-col items-center justify-center gap-2 p-4 rounded-lg
              border-2 transition-all duration-200
              ${
                lastExecuted === command.id
                  ? 'border-green-500/60 bg-green-500/10 scale-95'
                  : 'border-neon-red/30 bg-dark-panel/40 hover:border-neon-red/60 hover:bg-dark-panel/60'
              }
            `}
          >
            <span className="text-2xl">{command.icon}</span>
            <span className="text-xs font-space-mono text-neon-red text-center">
              {command.label}
            </span>
          </button>
        ))}
      </div>

      {/* Command history */}
      <div className="space-y-2 pt-4 border-t border-neon-red/10">
        <div className="text-xs font-space-mono text-neon-red/60">
          RECENT COMMANDS
        </div>
        <div className="space-y-1">
          {[
            { time: '2 min ago', cmd: 'Weather Report' },
            { time: '15 min ago', cmd: 'Control Lights' },
            { time: '1 hour ago', cmd: 'Play Music' },
          ].map((entry, i) => (
            <div
              key={i}
              className="flex items-center justify-between text-xs p-2 bg-dark-bg/30 rounded border border-neon-red/10"
            >
              <span className="text-neon-red/60 font-space-mono">{entry.cmd}</span>
              <span className="text-neon-red/40 text-xs">{entry.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

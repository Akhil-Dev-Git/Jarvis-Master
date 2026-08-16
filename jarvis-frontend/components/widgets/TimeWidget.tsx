'use client'

import React, { useState, useEffect } from 'react'
import { HUDElement } from '@/components'

/**
 * TimeWidget - Digital clock display
 */
export const TimeWidget: React.FC = () => {
  const [time, setTime] = useState<string>('')
  const [date, setDate] = useState<string>('')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString('en-US', { hour12: false }))
      setDate(now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }))
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="text-5xl font-orbitron font-bold text-neon-red mb-2">
          {time || '--:--:--'}
        </div>
        <div className="text-sm text-neon-red/60 font-space-mono">
          {date || 'Loading...'}
        </div>
      </div>

      <div className="space-y-3">
        <HUDElement
          label="UTC Offset"
          value={`UTC${new Date().toLocaleString('en-US', { timeZoneName: 'short' }).split(' ').pop()?.slice(-6)}`}
          variant="primary"
          animated={false}
        />
        <HUDElement
          label="Unix Time"
          value={Math.floor(Date.now() / 1000)}
          variant="secondary"
          animated={false}
        />
      </div>
    </div>
  )
}

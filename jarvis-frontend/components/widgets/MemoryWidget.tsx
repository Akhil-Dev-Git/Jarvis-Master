'use client'

import React, { useState, useEffect } from 'react'
import { HUDElement } from '@/components'

interface MemoryData {
  used: number
  total: number
  percentage: number
}

/**
 * MemoryWidget - RAM usage display
 */
export const MemoryWidget: React.FC = () => {
  const [memData, setMemData] = useState<MemoryData>({
    used: 0,
    total: 16,
    percentage: 0,
  })

  useEffect(() => {
    const fetchMemory = async () => {
      try {
        const res = await fetch('http://localhost:8080/api/status')
        if (!res.ok) throw new Error('Backend offline')
        const data = await res.json()
        
        setMemData({
          used: Math.round(data.memory_used * 10) / 10,
          total: Math.round(data.memory_total),
          percentage: Math.round(data.memory_percent),
        })
      } catch (err) {
        // Fallback simulation
        setMemData((prev) => {
          const random = Math.random()
          const trend = Math.sin(Date.now() / 8000) * 1.5
          const used = Math.max(2, Math.min(15, 8 + trend + (random - 0.5) * 3))
          return {
            used: Math.round(used * 10) / 10,
            total: prev.total,
            percentage: Math.round((used / prev.total) * 100),
          }
        })
      }
    }

    fetchMemory()
    const interval = setInterval(fetchMemory, 2000)
    return () => clearInterval(interval)
  }, [])

  const getGradientColor = (percentage: number): string => {
    if (percentage < 40) return 'from-neon-red to-neon-red'
    if (percentage < 70) return 'from-neon-gold to-neon-red'
    return 'from-red-500 to-neon-red'
  }

  return (
    <div className="space-y-6">
      {/* Memory bar */}
      <div>
        <div className="mb-2 flex justify-between items-center">
          <span className="text-xs font-space-mono text-neon-red/60">
            MEMORY USAGE
          </span>
          <span className="text-sm font-orbitron text-neon-red">
            {memData.percentage}%
          </span>
        </div>
        <div className="w-full h-3 bg-dark-bg/50 rounded-full overflow-hidden border border-neon-red/20">
          <div
            className={`h-full bg-gradient-to-r ${getGradientColor(memData.percentage)} transition-all duration-300`}
            style={{ width: `${memData.percentage}%` }}
          />
        </div>
      </div>

      {/* Detailed stats */}
      <div className="space-y-3">
        <HUDElement
          label="Used"
          value={`${memData.used}GB`}
          variant="primary"
          animated={false}
        />
        <HUDElement
          label="Total"
          value={`${memData.total}GB`}
          variant="secondary"
          animated={false}
        />
        <HUDElement
          label="Available"
          value={`${(memData.total - memData.used).toFixed(1)}GB`}
          variant="success"
          animated={false}
        />
      </div>

      {/* Memory lanes visualization */}
      <div className="space-y-2">
        <div className="text-xs font-space-mono text-neon-red/60">MEMORY LANES</div>
        <div className="space-y-1">
          {[1, 2, 3, 4].map((lane) => {
            const laneUsage = Math.random() * 100
            return (
              <div
                key={lane}
                className="flex items-center gap-2"
              >
                <span className="text-xs text-neon-red/40 w-6">CH{lane}</span>
                <div className="flex-1 h-2 bg-dark-bg/30 rounded border border-neon-red/10">
                  <div
                    className="h-full bg-neon-red/50"
                    style={{ width: `${laneUsage}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

'use client'

import React, { useState, useEffect } from 'react'
import { HUDElement } from '@/components'

interface CPUData {
  current: number
  average: number
  peak: number
}

/**
 * CPUMonitorWidget - CPU usage display with circular gauge visualization
 */
export const CPUMonitorWidget: React.FC = () => {
  const [cpuData, setCpuData] = useState<CPUData>({
    current: 0,
    average: 0,
    peak: 0,
  })

  useEffect(() => {
    const fetchCpu = async () => {
      try {
        const res = await fetch('http://localhost:8080/api/status')
        if (!res.ok) throw new Error('Backend offline')
        const data = await res.json()
        const current = Math.round(data.cpu_percent)

        setCpuData((prev) => ({
          current,
          average: Math.round((prev.average * 0.9 + current * 0.1) * 10) / 10,
          peak: Math.max(prev.peak, current),
        }))
      } catch (err) {
        // Fallback simulation
        setCpuData((prev) => {
          const random = Math.random()
          const trend = Math.sin(Date.now() / 5000) * 15
          const current = Math.max(10, Math.min(95, 35 + trend + (random - 0.5) * 20))
          return {
            current: Math.round(current),
            average: Math.round((prev.average * 0.9 + current * 0.1) * 10) / 10,
            peak: Math.max(prev.peak, Math.round(current)),
          }
        })
      }
    }

    fetchCpu()
    const interval = setInterval(fetchCpu, 1500)
    return () => clearInterval(interval)
  }, [])

  const getGaugeColor = (value: number): string => {
    if (value < 30) return '#00d9ff' // Cyan
    if (value < 60) return '#0099ff' // Blue
    if (value < 80) return '#ffb300' // Gold
    return '#ff4444' // Red
  }

  const circumference = 2 * Math.PI * 45
  const strokeDashoffset = circumference - (cpuData.current / 100) * circumference

  return (
    <div className="space-y-6">
      {/* Circular gauge */}
      <div className="flex justify-center">
        <svg width="140" height="140" className="transform -rotate-90">
          <circle
            cx="70"
            cy="70"
            r="45"
            fill="none"
            stroke="rgba(0, 217, 255, 0.2)"
            strokeWidth="8"
          />
          <circle
            cx="70"
            cy="70"
            r="45"
            fill="none"
            stroke={getGaugeColor(cpuData.current)}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.3s ease' }}
          />
          <text
            x="70"
            y="75"
            textAnchor="middle"
            className="font-orbitron font-bold text-xl"
            fill={getGaugeColor(cpuData.current)}
          >
            {cpuData.current}%
          </text>
        </svg>
      </div>

      {/* Stats */}
      <div className="space-y-3">
        <HUDElement
          label="Current"
          value={`${cpuData.current}%`}
          variant="primary"
          animated={false}
        />
        <HUDElement
          label="Average"
          value={`${cpuData.average}%`}
          variant="secondary"
          animated={false}
        />
        <HUDElement
          label="Peak"
          value={`${cpuData.peak}%`}
          variant="warning"
          animated={false}
        />
      </div>
    </div>
  )
}

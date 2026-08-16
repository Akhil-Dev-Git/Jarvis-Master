'use client'

import React, { useState, useEffect } from 'react'
import { HUDElement } from '@/components'

interface WeatherData {
  temp: number
  condition: string
  humidity: number
  windSpeed: number
  location: string
}

/**
 * WeatherWidget - Weather data integration
 */
export const WeatherWidget: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData>({
    temp: 72,
    condition: 'Partly Cloudy',
    humidity: 65,
    windSpeed: 8,
    location: 'San Francisco, CA',
  })

  useEffect(() => {
    // Simulate weather data changes
    const interval = setInterval(() => {
      setWeather((prev) => ({
        ...prev,
        temp: Math.round(prev.temp + (Math.random() - 0.5) * 4),
        humidity: Math.max(20, Math.min(95, prev.humidity + (Math.random() - 0.5) * 10)),
        windSpeed: Math.max(0, prev.windSpeed + (Math.random() - 0.5) * 3),
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const getWeatherEmoji = (condition: string): string => {
    const lower = condition.toLowerCase()
    if (lower.includes('cloud')) return '☁️'
    if (lower.includes('rain')) return '🌧️'
    if (lower.includes('snow')) return '❄️'
    if (lower.includes('clear') || lower.includes('sunny')) return '☀️'
    if (lower.includes('storm')) return '⛈️'
    if (lower.includes('wind')) return '💨'
    return '🌤️'
  }

  const getTempColor = (temp: number): string => {
    if (temp < 40) return 'text-blue-400'
    if (temp < 60) return 'text-neon-red'
    if (temp < 80) return 'text-neon-gold'
    return 'text-red-500'
  }

  return (
    <div className="space-y-6">
      {/* Main weather display */}
      <div className="text-center">
        <div className="text-5xl mb-2">{getWeatherEmoji(weather.condition)}</div>
        <div className={`text-4xl font-orbitron font-bold ${getTempColor(weather.temp)}`}>
          {weather.temp}°F
        </div>
        <div className="text-sm text-neon-red/60 font-space-mono mt-2">
          {weather.condition}
        </div>
        <div className="text-xs text-neon-red/40 font-space-mono mt-1">
          {weather.location}
        </div>
      </div>

      {/* Weather details */}
      <div className="space-y-3">
        <HUDElement
          label="Humidity"
          value={`${weather.humidity}%`}
          variant="primary"
          animated={false}
        />
        <HUDElement
          label="Wind Speed"
          value={`${weather.windSpeed.toFixed(1)} mph`}
          variant="secondary"
          animated={false}
        />
        <HUDElement
          label="UV Index"
          value="5"
          variant="warning"
          animated={false}
        />
      </div>

      {/* Forecast preview */}
      <div className="space-y-2">
        <div className="text-xs font-space-mono text-neon-red/60">
          5-DAY FORECAST
        </div>
        <div className="grid grid-cols-5 gap-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
            <div
              key={day}
              className="text-center p-2 bg-dark-bg/30 rounded border border-neon-red/10"
            >
              <div className="text-xs font-space-mono text-neon-red/60 mb-1">
                {day}
              </div>
              <div className="text-lg mb-1">
                {['☀️', '🌤️', '☁️', '🌧️', '⛈️'][i]}
              </div>
              <div className="text-xs text-neon-red font-orbitron">
                {68 + Math.floor(Math.random() * 12)}°
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

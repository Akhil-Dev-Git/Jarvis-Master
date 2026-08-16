'use client'

import React, { useState } from 'react'

/**
 * CalendarWidget - Schedule display with calendar view
 */
export const CalendarWidget: React.FC = () => {
  const [currentDate] = useState(new Date())

  const getDaysInMonth = (date: Date): number => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date): number => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const daysInMonth = getDaysInMonth(currentDate)
  const firstDay = getFirstDayOfMonth(currentDate)
  const today = new Date().getDate()
  const isCurrentMonth =
    currentDate.getMonth() === new Date().getMonth() &&
    currentDate.getFullYear() === new Date().getFullYear()

  const days = []
  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i)
  }

  const events = [
    { date: 5, title: 'Team Meeting', time: '10:00 AM' },
    { date: 12, title: 'Project Review', time: '2:00 PM' },
    { date: 19, title: 'Sprint Planning', time: '9:30 AM' },
    { date: 25, title: 'Release Deploy', time: '3:00 PM' },
  ]

  const getEventForDate = (date: number) => {
    return events.find((e) => e.date === date)
  }

  return (
    <div className="space-y-4">
      {/* Month and year */}
      <div className="text-center mb-4">
        <div className="text-lg font-orbitron font-bold text-neon-red">
          {currentDate.toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric',
          })}
        </div>
      </div>

      {/* Calendar grid */}
      <div>
        {/* Day headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div
              key={day}
              className="text-center text-xs font-space-mono text-neon-red/60 py-1"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, index) => {
            const event = day ? getEventForDate(day) : null
            const isToday = isCurrentMonth && day === today

            return (
              <div
                key={index}
                className={`
                  aspect-square flex flex-col items-center justify-center rounded
                  text-xs font-space-mono transition-all
                  ${
                    day
                      ? `border ${isToday ? 'bg-neon-red/20 border-neon-red/60' : 'border-neon-red/10 bg-dark-bg/30 hover:border-neon-red/40'}`
                      : 'bg-dark-bg/10'
                  }
                `}
              >
                {day && (
                  <>
                    <div
                      className={`
                        font-bold
                        ${isToday ? 'text-neon-red' : 'text-neon-red/60'}
                      `}
                    >
                      {day}
                    </div>
                    {event && (
                      <div className="text-xs mt-1">
                        {event.title.length > 8
                          ? '●'
                          : event.title.substring(0, 3)}
                      </div>
                    )}
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Upcoming events */}
      <div className="space-y-2 pt-4 border-t border-neon-red/10">
        <div className="text-xs font-space-mono text-neon-red/60">
          UPCOMING EVENTS
        </div>
        <div className="space-y-2">
          {events.slice(0, 3).map((event) => (
            <div
              key={event.date}
              className="flex items-start gap-2 p-2 bg-dark-bg/30 rounded border border-neon-red/10"
            >
              <div className="text-neon-red text-xs font-orbitron min-w-fit">
                {event.date}
              </div>
              <div className="flex-1">
                <div className="text-xs font-space-mono text-neon-red line-clamp-1">
                  {event.title}
                </div>
                <div className="text-xs text-neon-red/40">
                  {event.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

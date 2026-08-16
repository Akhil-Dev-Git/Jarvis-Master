'use client'

import { CinematicBackground } from '@/components'
import { Dashboard } from '@/components/Dashboard'

/**
 * Root page - Loads the full holographic dashboard immediately
 */
export default function Home() {
  return (
    <div className="w-screen h-screen overflow-hidden">
      <CinematicBackground color="rgba(255, 0, 60, 0.5)" />
      <Dashboard />
    </div>
  )
}

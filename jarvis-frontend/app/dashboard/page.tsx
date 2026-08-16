'use client'

import { ParticleField } from '@/components'
import { Dashboard } from '@/components/Dashboard'

/**
 * Dashboard page - Holographic dashboard with floating widgets
 */
export default function DashboardPage() {
  return (
    <div className="w-screen h-screen overflow-hidden">
      <ParticleField particleCount={50} speed={0.2} color="rgba(0, 217, 255, 0.15)" />
      <Dashboard />
    </div>
  )
}

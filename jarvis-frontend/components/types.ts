// Component prop types
export interface GlassPanelProps {
  children: React.ReactNode
  className?: string
  variant?: 'primary' | 'secondary' | 'accent'
  animated?: boolean
  glowIntensity?: 'low' | 'medium' | 'high'
}

export interface NeonButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'accent' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  disabled?: boolean
  loading?: boolean
  pulse?: boolean
}

export interface AnimatedTextProps {
  text: string
  variant?: 'title' | 'subtitle' | 'body' | 'code'
  delay?: number
  color?: 'blue' | 'cyan' | 'gold' | 'white'
  animate?: boolean
  glitch?: boolean
}

export interface HUDElementProps {
  label?: string
  value?: string | number
  icon?: React.ReactNode
  variant?: 'primary' | 'secondary' | 'success' | 'warning'
  animated?: boolean
  className?: string
}

export interface ParticleFieldProps {
  particleCount?: number
  speed?: number
  color?: string
  className?: string
}

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  color?: 'blue' | 'cyan' | 'gold'
  variant?: 'circle' | 'dots' | 'pulse' | 'ring'
}

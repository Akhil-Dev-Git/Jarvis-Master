// Dashboard utilities and physics helpers

export interface WidgetPosition {
  id: string
  x: number
  y: number
  width: number
  height: number
  minimized?: boolean
}

export interface WidgetConfig {
  id: string
  type: 'cpu' | 'memory' | 'network' | 'weather' | 'calendar' | 'time' | 'commands' | 'avatar'
  title: string
  defaultWidth: number
  defaultHeight: number
  minWidth?: number
  minHeight?: number
  resizable?: boolean
}

const GRID_SIZE = 16
const SNAP_THRESHOLD = 10

export const snapToGrid = (value: number, gridSize: number = GRID_SIZE): number => {
  return Math.round(value / gridSize) * gridSize
}

export const shouldSnapToGrid = (currentPos: number, gridPos: number): boolean => {
  return Math.abs(currentPos - gridPos) < SNAP_THRESHOLD
}

export const getGridPosition = (value: number): number => {
  return snapToGrid(value, GRID_SIZE)
}

export const calculateLayoutBounds = (
  positions: WidgetPosition[],
  containerWidth: number,
): { maxX: number; maxY: number } => {
  if (positions.length === 0) {
    return { maxX: 0, maxY: 0 }
  }

  let maxX = 0
  let maxY = 0

  positions.forEach((pos) => {
    const right = pos.x + pos.width
    const bottom = pos.y + pos.height

    if (right > maxX) maxX = right
    if (bottom > maxY) maxY = bottom
  })

  return {
    maxX: Math.min(maxX, containerWidth),
    maxY: Math.min(maxY, 2000),
  }
}

export const detectCollisions = (
  newPos: WidgetPosition,
  positions: WidgetPosition[],
): WidgetPosition[] => {
  return positions.filter((pos) => {
    if (pos.id === newPos.id) return false

    const collides =
      newPos.x < pos.x + pos.width &&
      newPos.x + newPos.width > pos.x &&
      newPos.y < pos.y + pos.height &&
      newPos.y + newPos.height > pos.y

    return collides
  })
}

export const repositionOnCollision = (
  newPos: WidgetPosition,
  collisions: WidgetPosition[],
  containerWidth: number,
): WidgetPosition => {
  if (collisions.length === 0) return newPos

  let adjusted = { ...newPos }

  collisions.forEach((collision) => {
    // Try moving to the right first
    if (collision.x + collision.width + 10 + adjusted.width <= containerWidth) {
      adjusted.x = collision.x + collision.width + 10
    } else {
      // Otherwise, move down
      adjusted.y = collision.y + collision.height + 10
    }
  })

  return adjusted
}

export const clampPosition = (
  pos: WidgetPosition,
  containerWidth: number,
  containerHeight: number,
): WidgetPosition => {
  return {
    ...pos,
    x: Math.max(0, Math.min(pos.x, containerWidth - pos.width)),
    y: Math.max(0, Math.min(pos.y, containerHeight - pos.height)),
  }
}

export const persistPositions = (positions: WidgetPosition[]): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('dashboard-widget-positions', JSON.stringify(positions))
  }
}

export const loadPositions = (): WidgetPosition[] | null => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('dashboard-widget-positions')
    if (stored) {
      try {
        return JSON.parse(stored)
      } catch (e) {
        console.error('Failed to load widget positions:', e)
        return null
      }
    }
  }
  return null
}

export const clearPositions = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('dashboard-widget-positions')
  }
}

// Responsive grid sizes for different breakpoints
export const getResponsiveGridConfig = (
  windowWidth: number,
): { columns: number; gap: number; padding: number } => {
  if (windowWidth < 640) {
    // Mobile
    return { columns: 1, gap: 8, padding: 8 }
  } else if (windowWidth < 1024) {
    // Tablet
    return { columns: 2, gap: 12, padding: 12 }
  } else if (windowWidth < 1920) {
    // Desktop
    return { columns: 3, gap: 16, padding: 16 }
  } else {
    // Ultra-wide
    return { columns: 4, gap: 20, padding: 20 }
  }
}

export const generateDefaultLayout = (
  configs: WidgetConfig[],
  containerWidth: number,
): WidgetPosition[] => {
  const padding = 16
  const gap = 16
  const columnWidth = (containerWidth - padding * 2 - gap * 2) / 3

  let positions: WidgetPosition[] = []
  let row = 0
  let col = 0

  configs.forEach((config) => {
    const x = padding + col * (columnWidth + gap)
    const y = padding + row * (config.defaultHeight + gap)

    positions.push({
      id: config.id,
      x: snapToGrid(x),
      y: snapToGrid(y),
      width: Math.min(config.defaultWidth, columnWidth),
      height: config.defaultHeight,
      minimized: false,
    })

    col++
    if (col >= 3) {
      col = 0
      row++
    }
  })

  return positions
}

export interface PopoverConfig {
  title?: string
  description?: string
  side?: 'top' | 'right' | 'bottom' | 'left'
  align?: 'start' | 'center' | 'end'
}

export interface Step {
  element?: string | Element
  popover?: PopoverConfig
}

export interface DriverConfig {
  steps?: Step[]
  showProgress?: boolean
  showButtons?: string[]
  allowClose?: boolean
  overlayColor?: string
  overlayOpacity?: number
  stagePadding?: number
  stageRadius?: number
  popoverOffset?: number
  animate?: boolean
  smoothScroll?: boolean
  onDestroyed?: () => void
  onPopoverRender?: (popover: HTMLElement, config: { config: DriverConfig; state: unknown }) => void
}

export interface DriverInstance {
  drive: () => void
  destroy: () => void
  moveNext: () => void
  movePrevious: () => void
  moveTo: (index: number) => void
  hasNextStep: () => boolean
  hasPreviousStep: () => boolean
  isActive: () => boolean
  getActiveIndex: () => number
  getActiveStep: () => Step | undefined
  getActiveElement: () => Element | undefined
  getPreviousElement: () => Element | undefined
  getPreviousStep: () => Step | undefined
}

export function driver(config?: DriverConfig): DriverInstance

export type IconSize = 'xs' | 'sm' | 'md' | 'lg'
export type ViewBoxShape = 'square' | 'wide' | 'tall' | 'custom'
export type CornerStyle = 'round' | 'square' | 'sharp'
export type CornerRadius = 'none' | 'slight' | 'medium' | 'full'

export const sizeMap: Record<IconSize, string> = {
  xs: 'w-2 h-2',
  sm: 'w-3 h-3',
  md: 'w-4 h-4',
  lg: 'w-5 h-5'
}

export const viewBoxMap: Record<ViewBoxShape, string> = {
  square: '0 0 24 24',
  wide: '0 0 32 24',
  tall: '0 0 24 32',
  custom: '0 0 24 24' // default, can be overridden by customViewBox
}



// cornerRadiusMap and cornerMap removed to simplify icon components.
// Reintroduce them later if you need programmatic corner control.
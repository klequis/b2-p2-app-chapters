type IconSize = 'xs' | 'sm' | 'md' | 'lg'
type ViewBoxShape = 'square' | 'wide' | 'tall' | 'custom'
type CornerStyle = 'round' | 'square' | 'sharp'
type CornerRadius = 'none' | 'slight' | 'medium' | 'full'

const sizeMap: Record<IconSize, string> = {
  xs: 'w-2 h-2',
  sm: 'w-3 h-3',
  md: 'w-4 h-4',
  lg: 'w-5 h-5'
}

const viewBoxMap: Record<ViewBoxShape, string> = {
  square: '0 0 24 24',
  wide: '0 0 32 24',
  tall: '0 0 24 32',
  custom: '0 0 24 24' // default, can be overridden by customViewBox
}

const cornerRadiusMap: Record<CornerRadius, number> = {
  none: 0,
  slight: 2,
  medium: 4,
  full: 8
}

const cornerMap: Record<CornerStyle, { cap: string; join: string }> = {
  round: { cap: 'round', join: 'round' },
  square: { cap: 'square', join: 'miter' },
  sharp: { cap: 'butt', join: 'miter' }
}

interface DeleteIconProps {
  size?: IconSize
  shape?: ViewBoxShape
  customViewBox?: string // For custom viewBox values
  corners?: CornerStyle
  cornerRadius?: CornerRadius
}

export function DeleteIcon({ 
  size = 'md', 
  shape = 'square', 
  customViewBox,
  corners = 'round',
  cornerRadius = 'none'
}: DeleteIconProps) {
  const viewBox = shape === 'custom' && customViewBox ? customViewBox : viewBoxMap[shape]
  const { cap, join } = cornerMap[corners]
  const radius = cornerRadiusMap[cornerRadius]
  
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox={viewBox}
      stroke-width="1.5"
      stroke="currentColor"
      class={sizeMap[size]}
    >
      <path
        stroke-linecap={cap as 'round' | 'square' | 'butt'}
        stroke-linejoin={join as 'round' | 'miter'}
        stroke-miterlimit={radius}
        d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79           
m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
      />
    </svg>
  )
}

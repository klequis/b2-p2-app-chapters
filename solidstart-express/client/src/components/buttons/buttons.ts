export type ButtonSizes = 'xs' | 'sm' | 'md' | 'lg'
export type ButtonColors =
  | 'blue'
  | 'red'
  | 'green'
  | 'yellow'
  | 'gray'
  | 'indigo'
  | 'cyan'
  | 'purple'
  | 'pink'
  | 'emerald'


  
const commonClasses = 'inline-flex items-center rounded-md'

export function getButtonClasses(
  size: ButtonSizes,
  color: ButtonColors
): string {
  const { bg, hover, text } = colors[color]
  const sizeClass = buttonSizes[size]
  return `${commonClasses} ${bg} ${hover} ${text} ${sizeClass}`
}

// Return the canonical list of supported button colors (for UI iteration)
export function getAllButtonColors(): ButtonColors[] {
  // Object.keys returns string[], cast to ButtonColors[] since keys match the union
  return Object.keys(colors) as ButtonColors[]
}

const buttonSizes: Record<ButtonSizes, string> = {
  xs: 'h-6 px-2 py-1 text-xs',
  sm: 'h-8 px-3 py-1.5 text-sm',
  md: 'h-10 px-4 py-2 text-base',
  lg: 'h-12 px-6 py-2.5 text-lg',
}

type Color = {
  bg: string
  hover: string
  text: string
}

// Convert ButtonColor to {bg, hover, text}
const colors: Record<ButtonColors, Color> = {
  blue: {
    bg: 'bg-blue-400',
    hover: 'hover:bg-blue-500',
    text: 'text-white',
  },
  red: {
    bg: 'bg-red-500',
    hover: 'hover:bg-red-600',
    text: 'text-white',
  },
  green: {
    bg: 'bg-green-400',
    hover: 'hover:bg-green-500',
    text: 'text-white',
  },
  yellow: {
    bg: 'bg-yellow-400',
    hover: 'hover:bg-yellow-500',
    text: 'text-gray-900', // Dark text for light background
  },
  gray: {
    bg: 'bg-gray-200',
    hover: 'hover:bg-gray-300',
    text: 'text-gray-800',
  },
  indigo: {
    bg: 'bg-indigo-400',
    hover: 'hover:bg-indigo-500',
    text: 'text-white',
  },
  cyan: {
    bg: 'bg-cyan-400',
    hover: 'hover:bg-cyan-500',
    text: 'text-gray-900', // Dark text for light background
  },
  purple: {
    bg: 'bg-purple-400',
    hover: 'hover:bg-purple-500',
    text: 'text-white',
  },
  pink: {
    bg: 'bg-pink-400',
    hover: 'hover:bg-pink-500',
    text: 'text-white',
  },
  emerald: {
    bg: 'bg-emerald-400',
    hover: 'hover:bg-emerald-500',
    text: 'text-white',
  },
}

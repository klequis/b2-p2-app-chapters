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
  const { bg, hover, border, textColor } = colors[color]
  const sizeClass = buttonSizes[size]
  // console.log('getButtonClasses:', {
    // size,
    // color,
    // border,
    // bg,
    // hover,
    // text,
    // sizeClass,
  // })
  const r = `${commonClasses} ${textColor} ${border} ${bg} ${hover} ${sizeClass}`
  // console.log('r:', r)
  return r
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
  border: string
  textColor: string,
  bg: string
  hover: string
}

// Convert ButtonColor to {bg, hover, text}
const colors: Record<ButtonColors, Color> = {
  blue: {
    border: 'border border-blue-700',
    textColor: 'text-blue-700',
    bg: "bg-white",
    hover: 'hover:bg-blue-500',
  },
  red: {
    border: 'border border-red-700',
    textColor: 'text-red-700',
    bg: 'bg-red-500',
    hover: 'hover:bg-red-600',
  },
  green: {
    border: 'border border-green-700',
    textColor: 'text-green-700',
    bg: 'bg-green-400',
    hover: 'hover:bg-green-500',
  },
  yellow: {
    border: 'border border-yellow-700',
    textColor: 'text-yellow-700',
    bg: 'bg-yellow-400',
    hover: 'hover:bg-yellow-500',
  },
  gray: {
    border: 'border border-gray-700',
    textColor: 'text-gray-700',
    bg: 'bg-gray-200',
    hover: 'hover:bg-gray-300',
  },
  indigo: {
    border: 'border border-indigo-700',
    textColor: 'text-indigo-700',
    bg: 'bg-indigo-400',
    hover: 'hover:bg-indigo-500',
  },
  cyan: {
    border: 'border border-cyan-700',
    textColor: 'text-cyan-700',
    bg: 'bg-cyan-400',
    hover: 'hover:bg-cyan-500',
  },
  purple: {
    border: 'border border-purple-700',
    textColor: 'text-purple-700',
    bg: 'bg-purple-400',
    hover: 'hover:bg-purple-500',
  },
  pink: {
    border: 'border border-pink-700',
    textColor: 'text-pink-700',
    bg: 'bg-pink-400',
    hover: 'hover:bg-pink-500',
  },
  emerald: {
    border: 'border border-emerald-700',
    textColor: 'text-emerald-700',
    bg: 'bg-emerald-400',
    hover: 'hover:bg-emerald-500',
  },
}

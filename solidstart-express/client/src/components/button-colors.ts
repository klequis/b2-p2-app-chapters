export type ButtonColor = 
  | 'blue'    // primary
  | 'red'     // danger
  | 'green'   // success
  | 'yellow'  // warning
  | 'gray'    // neutral
  | 'indigo'  // accent
  | 'cyan'    // info
  | 'purple'  // secondary
  | 'pink'    // highlight
  | 'emerald' // alt success

export const getButtonColors = (color: ButtonColor = 'blue') => {
  const colorMap: Record<ButtonColor, { bg: string, hover: string, text: string }> = {
    blue: {
      bg: 'bg-blue-400',
      hover: 'hover:bg-blue-500',
      text: 'text-white'
    },
    red: {
      bg: 'bg-red-500',
      hover: 'hover:bg-red-600',
      text: 'text-white'
    },
    green: {
      bg: 'bg-green-400',
      hover: 'hover:bg-green-500',
      text: 'text-white'
    },
    yellow: {
      bg: 'bg-yellow-400',
      hover: 'hover:bg-yellow-500',
      text: 'text-gray-900'  // Dark text for light background
    },
    gray: {
      bg: 'bg-gray-200',
      hover: 'hover:bg-gray-300',
      text: 'text-gray-800'
    },
    indigo: {
      bg: 'bg-indigo-400',
      hover: 'hover:bg-indigo-500',
      text: 'text-white'
    },
    cyan: {
      bg: 'bg-cyan-400',
      hover: 'hover:bg-cyan-500',
      text: 'text-gray-900'  // Dark text for light background
    },
    purple: {
      bg: 'bg-purple-400',
      hover: 'hover:bg-purple-500',
      text: 'text-white'
    },
    pink: {
      bg: 'bg-pink-400',
      hover: 'hover:bg-pink-500',
      text: 'text-white'
    },
    emerald: {
      bg: 'bg-emerald-400',
      hover: 'hover:bg-emerald-500',
      text: 'text-white'
    }
  }

  return colorMap[color]
}
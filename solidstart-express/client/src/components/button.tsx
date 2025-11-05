import type { ParentProps } from 'solid-js'

interface ButtonProps extends ParentProps {
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'outline-primary' | 'outline-secondary' | 'outline-danger'
  size?: 'sm' | 'lg'
  class?: string
  title?: string
  onClick?: () => void
}

export function Button(props: ButtonProps) {
  const getVariantClass = () => {
    const baseClasses = 'font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-200'
    
    switch (props.variant) {
      case 'primary': 
        return `${baseClasses} bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500`
      case 'secondary': 
        return `${baseClasses} bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500`
      case 'success': 
        return `${baseClasses} bg-green-600 text-white hover:bg-green-700 focus:ring-green-500`
      case 'danger': 
        return `${baseClasses} bg-red-600 text-white hover:bg-red-700 focus:ring-red-500`
      case 'warning': 
        return `${baseClasses} bg-yellow-500 text-white hover:bg-yellow-600 focus:ring-yellow-500`
      case 'info': 
        return `${baseClasses} bg-cyan-600 text-white hover:bg-cyan-700 focus:ring-cyan-500`
      case 'outline-primary': 
        return `${baseClasses} border-2 border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-500`
      case 'outline-secondary': 
        return `${baseClasses} border-2 border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500`
      case 'outline-danger': 
        return `${baseClasses} border-2 border-red-600 text-red-600 hover:bg-red-50 focus:ring-red-500`
      default: 
        return `${baseClasses} bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500`
    }
  }

  const getSizeClass = () => {
    switch (props.size) {
      case 'sm': return 'px-3 py-1.5 text-sm'
      case 'lg': return 'px-6 py-3 text-lg'
      default: return 'px-4 py-2 text-sm'
    }
  }

  const classes = [
    getVariantClass(),
    getSizeClass(),
    props.class
  ].filter(Boolean).join(' ')

  return (
    <button 
      class={classes}
      type={props.type || 'button'}
      title={props.title}
      onClick={props.onClick}
    >
      {props.children}
    </button>
  )
}

export default Button
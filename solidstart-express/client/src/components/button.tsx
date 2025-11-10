import { JSX } from 'solid-js'
import { ButtonColor, getButtonColors } from './button-colors'

type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

export function Button(props: {
  size?: ButtonSize
  type?: 'button' | 'submit' | 'reset'
  color?: ButtonColor
  children: JSX.Element
  onClick?: () => void
}) {
  const sizeClasses = {
    xs: 'h-6 px-2 py-1 text-xs',
    sm: 'h-8 px-3 py-1.5 text-sm',
    md: 'h-10 px-4 py-2 text-base',
    lg: 'h-12 px-6 py-2.5 text-lg'
  }

  const baseClasses = 'inline-flex items-center justify-center rounded-md'
  const { bg, hover, text } = getButtonColors(props.color)
  const sizeClass = sizeClasses[props.size ?? 'sm']
  
  return (
    <button
      type={props.type ?? 'button'}
      class={`${baseClasses} ${bg} ${hover} ${text} ${sizeClass}`}
      onClick={props.onClick}
    >
      {props.children}
    </button>
  )
}

export default Button
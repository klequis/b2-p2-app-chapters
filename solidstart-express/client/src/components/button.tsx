import { JSX, ParentProps } from 'solid-js'

type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

export function Button(props: {
  size?: ButtonSize
  type?: 'button' | 'submit' | 'reset'
  class?: string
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
  const colorClasses = props.class ?? 'bg-blue-400 hover:bg-blue-500 text-white'
  const sizeClass = sizeClasses[props.size ?? 'sm']
  
  return (
    <button
      type={props.type ?? 'button'}
      class={`${baseClasses} ${colorClasses} ${sizeClass}`}
      onClick={props.onClick}
    >
      {props.children}
    </button>
  )
}

export default Button
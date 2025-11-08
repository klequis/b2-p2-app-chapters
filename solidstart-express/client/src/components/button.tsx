import type { ParentProps } from 'solid-js'

type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

interface ButtonProps extends ParentProps {
  type?: 'button' | 'submit' | 'reset'
  size: ButtonSize
  class?: string
  title?: string
  onClick?: () => void
}

const sizeMap: Record<ButtonSize, string> = {
  xs: 'w-2 h-2',
  sm: 'w-3 h-3',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
}

//* rounded-[<value>]
//* <value>; a specific value like px, 0.5rem, 2rem, etc.

export function Button(props: ButtonProps) {
  const colorClass = 'bg-red-600 hover:bg-red-700'
  const focus = 'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:outline-none focus:ring-red-500'
  const transition = 'transition-colors duration-200'
  const clx = `${colorClass} ${sizeMap[props.size]} rounded-[0.12rem] ${transition} ${focus}`
  return (
    <button
      class={clx}
      type={props.type || 'button'}
      title={props.title}
      onClick={props.onClick}
    >
      {props.children}
    </button>
  )
}
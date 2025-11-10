import type { ParentProps } from 'solid-js'

type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

interface ButtonProps extends ParentProps {
  size: ButtonSize
  type?: 'submit' | 'reset'
  class?: string
  onClick?: () => void
}

// const sizeMap: Record<ButtonSize, string> = {
//   xs: 'w-2 h-2',
//   sm: 'w-3 h-3',
//   md: 'w-4 h-4',
//   lg: 'w-5 h-5',
// }

//! remove width class
const sizeMap: Record<ButtonSize, string> = {
  xs: 'h-2 text-xs',
  sm: 'h-3 text-sm',
  md: 'h-auto text-xs',
  lg: 'h-5 text-lg',
}

//* rounded-[<value>]
//* <value>; a specific value like px, 0.5rem, 2rem, etc.

export function Button(props: ButtonProps) {
  //*
  const color = ``
  const focus = ''
  const tx = 'transition-colors duration-200'
  const shape = 'rounded-[0.12rem]'
  const cx = `${color} ${focus} ${tx} ${shape}`
  //*

  const colorClass = 'bg-red-600 hover:bg-red-700'
  const focusClass =
    'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:outline-none focus:ring-red-500'
  const txClass = 'transition-colors duration-200'
  const clx = `${colorClass} ${
    sizeMap[props.size]
  } rounded-[0.12rem] ${txClass} ${focusClass}`

  return (
    <button class={clx} type={props.type} onClick={props.onClick}>
      {props.children}
    </button>
  )
}

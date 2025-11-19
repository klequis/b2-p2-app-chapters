import { A } from '@solidjs/router'
import { getButtonClasses, ButtonSizes, ButtonColors } from './buttons'
import { createEffect } from 'solid-js'
import $ from 'vinxi/dist/types/runtime/sh'

export function ButtonLink(props: {
  size?: ButtonSizes
  color?: ButtonColors
  text: string
  href: string
}) {
  // Original classes:
  // const clx = `button text-decoration-none p-0 flex justify-between items-center w-full text-left`
  // const { bg, hover, text } = getButtonColors(props.color)
  // const sizeMap: Record<ButtonSize, string> = {
  //   xs: 'px-2 py-1 text-xs',
  //   sm: 'px-3 py-1.5 text-sm',
  //   md: 'px-4 py-2 text-base',
  //   lg: 'px-6 py-2.5 text-lg'
  // }
  // const sizeClass = sizeMap[props.size ?? 'sm']

  // const cls = getButtonClasses(props.size ?? 'sm', props.color ?? 'blue')
  // const cls = getButtonClasses('xs', 'blue')

  // const cls = {
  //   border: 'border border-blue-700',
  //   textColor: 'text-blue-700',
  //   bg: 'bg-blue-100',
  // }

  const cls = {
    bg: 'bg-cyan-400 hover:bg-cyan-500',
    border: 'border border-cyan-500',
    textColor: 'text-white',
    mp: 'px-2 py-1 text-xs',
  }

  // createEffect(() => {
  //   console.log('ButtonLink props:', props)
  //   console.log('ButtonLink classes:', cls)
  // })
  //? do I need to add justify-center here?
  return (
    <button class="bg-blue-400 hover:bg-blue-500 text-white py-1 px-1.5 rounded text-[1rem]">
      <A
        href={props.href}
      >
        {props.text}
      </A>
    </button>
  )
}

export default ButtonLink

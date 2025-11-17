import { A } from '@solidjs/router'
import { getButtonClasses, ButtonSizes, ButtonColors } from './buttons'
import { createEffect } from 'solid-js'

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
  const cls = getButtonClasses('xs', 'blue')

  // createEffect(() => {
  //   console.log('ButtonLink props:', props)
  //   console.log('ButtonLink classes:', cls)
  // })
  //? do I need to add justify-center here?
  return (
    <A
      href={props.href}
      class={cls}
    >
      {props.text}
    </A>
  )
}

export default ButtonLink

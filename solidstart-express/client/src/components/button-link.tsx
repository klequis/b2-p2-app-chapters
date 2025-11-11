import { A } from '@solidjs/router'
import { ButtonColor, getButtonColors } from './button-colors'

type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

export function ButtonLink(props: {
  text: string
  href: string
  color?: ButtonColor
  size?: ButtonSize
}) {
  // Original classes:
  // const clx = `button text-decoration-none p-0 flex justify-between items-center w-full text-left`
  const { bg, hover, text } = getButtonColors(props.color)
  const sizeMap: Record<ButtonSize, string> = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-2.5 text-lg'
  }
  const sizeClass = sizeMap[props.size ?? 'sm']

  return (
    <A
      href={props.href}
      class={`inline-flex items-center rounded-md ${bg} ${hover} ${text} ${sizeClass}`}
    >
      {props.text}
    </A>
  )
}

export default ButtonLink

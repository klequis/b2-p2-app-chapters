import { A } from '@solidjs/router'
import { ButtonColor, getButtonColors } from './button-colors'

export function ButtonLink(props: { 
  text: string
  href: string
  color?: ButtonColor 
}) {
  // Original classes:
  // const clx = `button text-decoration-none p-0 flex justify-between items-center w-full text-left`
  const { bg, hover, text } = getButtonColors(props.color)
  
  return (
    <A
      href={props.href}
      class={`inline-flex items-center px-4 py-2 rounded-md ${bg} ${hover} ${text}`}
    >
      {props.text}
    </A>
  )
}

export default ButtonLink

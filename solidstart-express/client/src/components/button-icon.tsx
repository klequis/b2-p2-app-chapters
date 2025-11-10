import { JSX } from 'solid-js'
import { ButtonColor, getButtonColors } from './button-colors'

export function ButtonIcon(props: {
  children: JSX.Element
  onClick?: () => void
  title?: string
  color?: ButtonColor
}) {
  const { bg, hover, text } = getButtonColors(props.color)

  return (
    <button
      type="button"
      class={`inline-flex items-center justify-center p-1 rounded-md ${bg} ${hover} ${text}`}
      onClick={props.onClick}
      title={props.title}
    >
      {props.children}
    </button>
  )
}

export default ButtonIcon
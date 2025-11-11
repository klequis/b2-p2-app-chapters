import { JSX } from 'solid-js'
import { ButtonColor, getButtonColors } from './button-colors'

type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

export function ButtonIcon(props: {
  children: JSX.Element
  onClick?: () => void
  title?: string
  color?: ButtonColor
  type?: 'button' | 'submit' | 'reset'
  size?: ButtonSize
}) {
  const { bg, hover, text } = getButtonColors(props.color)
  const btnType = props.type ?? 'button'
  
  const sizeClassMap: Record<ButtonSize, string> = {
    xs: 'w-6 h-6 p-1',
    sm: 'w-8 h-8 p-1.5',
    md: 'w-10 h-10 p-2',
    lg: 'w-12 h-12 p-2.5'
  }

  const sizeClass = sizeClassMap[props.size ?? 'sm']

  return (
    <button
      type={btnType}
      class={`inline-flex items-center justify-center rounded-md ${bg} ${hover} ${text} ${sizeClass}`}
      onClick={props.onClick}
      title={props.title}
    >
      <span class="w-full h-full flex items-center justify-center">{props.children}</span>
    </button>
  )
}

export default ButtonIcon
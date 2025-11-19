import { JSX } from 'solid-js'
import { getButtonClasses, ButtonSizes, ButtonColors } from './buttons'

type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

export function ButtonIcon(props: {
  type: 'button' | 'submit' | 'reset'
  size?: ButtonSizes
  color?: ButtonColors
  text?: string
  onClick?: () => void
  children: JSX.Element
}) {
  const btnType = props.type ?? 'button'

  return (
    <button
      type={btnType}
      class={getButtonClasses(props.size ?? 'sm', props.color ?? 'blue')}
      onClick={props.onClick}
      title={props.text}
    >
      <span class="w-full h-full flex items-center justify-center">
        {props.children}
      </span>
    </button>
  )
}

export default ButtonIcon

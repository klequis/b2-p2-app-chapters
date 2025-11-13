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

  //   const sizeClassMap: Record<ButtonSize, string> = {
  //     xs: 'w-6 h-6 p-1',
  //     sm: 'w-8 h-8 p-1.5',
  //     md: 'w-10 h-10 p-2',
  //     lg: 'w-12 h-12 p-2.5'
  //   }

  //   const sizeClass = sizeClassMap[props.size ?? 'sm']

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

import { getButtonClasses, ButtonSizes, ButtonColors } from './buttons'

export function Button(props: {
  type: 'button' | 'submit' | 'reset'
  text: string
  size?: ButtonSizes
  color?: ButtonColors
  onClick?: () => void
}) {
  //   const btnColor = (props.color ?? 'blue') as keyof typeof colors
  //   const baseClasses = 'inline-flex items-center justify-center rounded-md'
  //   const { bg, hover, text } = colors[btnColor]
  //   const sizeClass = buttonSizes[props.size ?? 'sm']

  return (
    <button
      type={props.type}
      class={getButtonClasses(props.size ?? 'sm', props.color ?? 'blue')}
      onClick={props.onClick}
    >
      {props.text}
    </button>
  )
}

export default Button

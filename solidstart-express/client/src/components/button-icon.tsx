import { JSX } from 'solid-js'

export function ButtonIcon(props: {
  children: JSX.Element
  onClick?: () => void
  title?: string
}) {
  return (
    <button
      type="button"
      class="inline-flex items-center justify-center p-1 rounded-md bg-blue-400 hover:bg-blue-500 text-white"
      onClick={props.onClick}
      title={props.title}
    >
      {props.children}
    </button>
  )
}

export default ButtonIcon
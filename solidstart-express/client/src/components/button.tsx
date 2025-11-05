import type { ParentProps } from 'solid-js'

export function Button(props: ParentProps) {

  return (
    <button class="btn">
      {props.children}
    </button>
  )
}

export default Button
import type { ParentProps } from 'solid-js'

type Mode = 'primary' | "success" | "warning" | "danger" | "info"

export function Alert(props: ParentProps & { mode?: Mode }) {
  const mode = props.mode || 'primary'
  return (
    <div class={`alert alert-${mode}`} role="alert">
      {props.children}
    </div>
  )
}

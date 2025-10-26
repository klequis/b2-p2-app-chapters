import type { ParentProps } from 'solid-js'

export function Alert(props: ParentProps) {
  return (
    <div class="alert alert-info" role="alert">
      {props.children}
    </div>
  )
}

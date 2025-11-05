import { JSX } from 'solid-js'

interface ComponentProps {
  children: JSX.Element
  class?: string
}

export function Component(props: ComponentProps) {
  return (
    <div class={props.class || ''}>
      {props.children}
    </div>
  )
}
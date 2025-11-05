import { JSX } from 'solid-js'

interface FilenameProps {
  text: string
  large?: boolean
  small?: boolean
  class?: string
}

export function Filename(props: FilenameProps) {
  return (
    <div class={props.class || ''}>
      {props.text}
    </div>
  )
}
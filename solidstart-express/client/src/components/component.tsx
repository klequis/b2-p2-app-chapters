import { JSX } from 'solid-js'
import { Filename } from './filename'
import { ParentProps } from 'solid-js'

interface ComponentProps extends ParentProps {
  filename: string
}

export function Component(props: ComponentProps) {
  return (
    <div class="component">
      <Filename text={props.filename} />
      <div class="component-inner">{props.children}</div>
    </div>
  )
}

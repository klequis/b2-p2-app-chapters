import { JSX } from 'solid-js'
import styles from './component.module.css'

interface ComponentProps {
  children: JSX.Element
  class?: string
}

export function Component(props: ComponentProps) {
  return (
    <div class={`container-fluid ${styles.component} ${props.class || ''}`}>
      {props.children}
    </div>
  )
}
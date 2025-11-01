import { JSX } from 'solid-js'

interface MarginContainerProps {
  children: JSX.Element
}

export default function MarginContainer(props: MarginContainerProps) {
  return (
    <div class="ms-3 mt-1">
      {props.children}
    </div>
  )
}
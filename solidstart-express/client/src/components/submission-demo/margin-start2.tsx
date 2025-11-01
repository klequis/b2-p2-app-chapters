import { JSX } from 'solid-js'

interface MarginStart2Props {
  children: JSX.Element
}

export default function MarginStart2(props: MarginStart2Props) {
  return (
    <div class="ms-2">
      {props.children}
    </div>
  )
}
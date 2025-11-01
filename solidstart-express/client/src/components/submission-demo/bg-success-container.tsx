import { JSX } from 'solid-js'

interface BgSuccessContainerProps {
  children: JSX.Element
}

export default function BgSuccessContainer(props: BgSuccessContainerProps) {
  return (
    <div class="bg-success bg-opacity-10 p-2 rounded">
      {props.children}
    </div>
  )
}
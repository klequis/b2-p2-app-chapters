interface BgDangerContainerProps {
  message: string
  className?: string
}

export default function BgDangerContainer(props: BgDangerContainerProps) {
  return (
    <div class={`bg-danger bg-opacity-10 p-2 rounded ${props.className || ''}`}>
      <strong class="text-danger">
        {props.message}
      </strong>
    </div>
  )
}
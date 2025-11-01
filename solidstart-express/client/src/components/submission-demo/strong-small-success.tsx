interface StrongSmallSuccessProps {
  children: string
}

export default function StrongSmallSuccess(props: StrongSmallSuccessProps) {
  return (
    <strong class="text-success small">{props.children}</strong>
  )
}
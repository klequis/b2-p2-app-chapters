interface TextStrongDarkProps {
  children: string
}

export default function TextStrongDark(props: TextStrongDarkProps) {
  return (
    <strong class="text-dark">{props.children}</strong>
  )
}
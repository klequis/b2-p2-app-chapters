interface CodeTextDarkBoldProps {
  children: string
}

export default function CodeTextDarkBold(props: CodeTextDarkBoldProps) {
  return (
    <code class="text-dark fw-bold bg-light px-1">{props.children}</code>
  )
}
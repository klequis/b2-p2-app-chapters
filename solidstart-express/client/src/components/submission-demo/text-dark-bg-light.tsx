interface TextDarkBgLightProps {
  children: string
}

export default function TextDarkBgLight(props: TextDarkBgLightProps) {
  return (
    <code class="text-dark bg-light px-2 py-1 ms-2">{props.children}</code>
  )
}
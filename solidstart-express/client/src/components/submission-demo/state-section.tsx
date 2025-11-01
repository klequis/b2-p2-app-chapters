import TextStrongDark from './text-strong-dark'

interface StateSectionProps {
  label: string
  children: any
  className?: string
}

export default function StateSection(props: StateSectionProps) {
  return (
    <div class={props.className || "mb-2"}>
      <TextStrongDark>{props.label}</TextStrongDark>:
      {props.children}
    </div>
  )
}
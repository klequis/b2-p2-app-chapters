import { A } from '@solidjs/router'

export function Link(props: { href: string; text: string }) {
  return (
    <A href={props.href} class="text-blue-600 hover:text-blue-800">
      {props.text}
    </A>
  )
}

import { A } from '@solidjs/router'

export function ButtonLink(props: { text: string; href: string }) {
  // Original classes:
  // const clx = `button text-decoration-none p-0 flex justify-between items-center w-full text-left`
  return (
    <A
      href={props.href}
      class="inline-flex items-center px-4 py-2 bg-blue-400 hover:bg-blue-500 text-white rounded-md"
    >
      {props.text}
    </A>
  )
}

export default ButtonLink

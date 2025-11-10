import { A } from '@solidjs/router'import { A } from '@solidjs/router'



export function ButtonLink(props: { text: string; href: string }) {export function ButtonLink(props: { text: string; href: string }) {

  return (  // Original classes:

    <A  // const clx = `button text-decoration-none p-0 flex justify-between items-center w-full text-left`

      href={props.href}  return (

      class="inline-flex items-center px-4 py-2 bg-blue-400 hover:bg-blue-500 text-white rounded-md"    <A

    >      href={props.href}

      {props.text}      class="inline-flex items-center px-4 py-2 bg-blue-400 hover:bg-blue-500 text-white rounded-md"

    </A>    >

  )      {props.text}

}    </A>

  )

export default ButtonLink}

export default ButtonLink

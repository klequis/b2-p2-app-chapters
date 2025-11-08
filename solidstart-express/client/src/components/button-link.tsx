import { A } from '@solidjs/router'
interface ButtonLinkProps extends JSX.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string
  href: string
}

export function ButtonLink(props: { text: string; href: string }) {

  const classes = () => {
    // let btnClasses = [
    //   'btn',
    //   'btn-link',
    //   'text-decoration-none',
    //   'p-0',
    //   'd-flex',
    //   'justify-content-between',
    //   'align-items-center',
    //   'w-100',
    //   'text-start',
    // ]
    
  }
  const clx = `button text-decoration-none p-0 flex justify-between items-center w-full text-left`

  return (
    <A class={clx} href={props.href}>
      {props.text}
    </A>
  )
}

export default ButtonLink

import { JSX, mergeProps, splitProps } from "solid-js"

interface ButtonLinkProps extends JSX.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button text content */
  text: string
  /** Optional href for link-like behavior (though this is still a button) */
  href?: string
  /** Additional CSS classes */
  class?: string
}

export function ButtonLink(props: ButtonLinkProps) {
  const merged = mergeProps({ 
    type: 'button' as const 
  }, props)
  
  const [local, others] = splitProps(merged, ['text', 'href', 'class'])
  
  // Build classes with Bootstrap link button styling
  const classes = () => {
    let btnClasses = ['btn', 'btn-link', 'text-decoration-none', 'p-0', 'd-flex', 'justify-content-between', 'align-items-center', 'w-100', 'text-start']
    
    if (local.class) {
      btnClasses.push(local.class)
    }
    
    return btnClasses.join(' ')
  }

  return (
    <button class={classes()} {...others}>
      {local.text}
    </button>
  )
}

export default ButtonLink
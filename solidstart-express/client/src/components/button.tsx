import { JSX, mergeProps, splitProps } from "solid-js"

interface ButtonProps extends JSX.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button variant (Bootstrap classes) */
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark' | 'link' | 'outline-primary' | 'outline-secondary' | 'outline-success' | 'outline-danger' | 'outline-warning' | 'outline-info' | 'outline-light' | 'outline-dark'
  /** Button size */
  size?: 'sm' | 'lg'
  /** Button text content */
  children?: JSX.Element
  /** Additional CSS classes */
  class?: string
}

export function Button(props: ButtonProps) {
  const merged = mergeProps({ 
    variant: 'primary' as const,
    type: 'button' as const 
  }, props)
  
  const [local, others] = splitProps(merged, ['variant', 'size', 'class', 'children'])
  
  // Build Bootstrap classes
  const classes = () => {
    let btnClasses = ['btn', `btn-${local.variant}`]
    
    if (local.size) {
      btnClasses.push(`btn-${local.size}`)
    }
    
    if (local.class) {
      btnClasses.push(local.class)
    }
    
    return btnClasses.join(' ')
  }

  return (
    <button class={classes()} {...others}>
      {local.children}
    </button>
  )
}

export default Button
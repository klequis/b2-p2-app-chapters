import { JSX, splitProps } from 'solid-js'

interface InputProps extends JSX.InputHTMLAttributes<HTMLInputElement> {
  /**
   * Additional CSS classes to apply
   */
  class?: string
}

/**
 * Consistent input component for forms
 * 
 * @example
 * <Input type="text" name="email" placeholder="Enter email" />
 * <Input type="number" min="1" max="120" />
 */
export default function Input(props: InputProps) {
  const [local, others] = splitProps(props, ['class'])
  
  const baseClasses = 'mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400'
  const classes = `${baseClasses}${local.class ? ` ${local.class}` : ''}`
  
  return (
    <input class={classes} {...others} />
  )
}
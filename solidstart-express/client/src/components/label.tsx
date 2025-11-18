import { JSX, splitProps } from 'solid-js'

interface LabelProps extends JSX.LabelHTMLAttributes<HTMLLabelElement> {
  /**
   * Whether this is a checkbox/radio label
   * @default false
   */
  check?: boolean
  /**
   * Additional CSS classes to apply
   */
  class?: string
  /**
   * Label text content
   */
  text: string
}

/**
 * Consistent label component for forms
 * 
 * @example
 * // Regular form label
 * <Label for="name" text="Full Name" />
 * 
 * // Checkbox label
 * <Label for="active" check text="Active Status" />
 * 
 * // With additional classes
 * <Label for="special" text="Special Field" class="text-red-600" />
 */
export default function Label(props: LabelProps) {
  const [local, others] = splitProps(props, ['check', 'class', 'text'])
  
  const baseClass = local.check 
    ? 'text-sm font-medium text-slate-700 flex items-center' 
    : 'block text-sm font-semibold text-slate-700 mb-1'
  const classes = `${baseClass}${local.class ? ` ${local.class}` : ''}`
  
  return (
    <label class={classes} {...others}>
      {local.text}
    </label>
  )
}
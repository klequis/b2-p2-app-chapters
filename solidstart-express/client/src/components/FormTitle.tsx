import { JSX } from 'solid-js'

interface FormTitleProps {
  text: string
  class?: string
}

/**
 * FormTitle Component
 * 
 * A standardized form title component that provides consistent styling
 * across all forms in the application.
 * 
 * Features:
 * - Left-aligned text (no center alignment)
 * - No icons (clean, text-only design)
 * - Consistent Bootstrap classes
 * - Optional additional classes
 * 
 * @example
 * <FormTitle text="Add User" />
 * <FormTitle text="Edit User" class="text-primary" />
 */
export default function FormTitle(props: FormTitleProps): JSX.Element {
  return (
    <h3 class={`card-title mb-4 ${props.class || ''}`}>
      {props.text}
    </h3>
  )
}
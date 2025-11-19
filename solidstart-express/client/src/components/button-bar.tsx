import { JSX, ParentProps } from 'solid-js'

interface ButtonBarProps extends ParentProps {
  /**
   * Items to display on the left side of the button bar
   */
  left?: JSX.Element
  /**
   * Items to display on the right side of the button bar
   */
  right?: JSX.Element
  /**
   * Additional CSS classes
   */
  class?: string
}

/**
 * Button bar component with flexible left/right alignment
 * 
 * @example
 * // Both left and right items
 * <ButtonBar
 *   left={<ButtonLink href="/add" text="Add" color="green" />}
 *   right={<ResetData dataset="users" />}
 * />
 * 
 * @example
 * // Only left items
 * <ButtonBar
 *   left={<>
 *     <Button>Action 1</Button>
 *     <Button>Action 2</Button>
 *   </>}
 * />
 */
export function ButtonBar(props: ButtonBarProps) {
  return (
    <div class={`border w-full flex justify-between items-center my-4 px-2 gap-2 ${props.class || ''}`}>
      <div class="flex items-center gap-2">
        {props.left}
      </div>
      <div class="flex items-center gap-2">
        {props.right}
      </div>
    </div>
  )
}

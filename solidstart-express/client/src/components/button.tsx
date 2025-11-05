import type { ParentProps } from 'solid-js'

interface ButtonProps extends ParentProps {
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'outline-primary' | 'outline-danger'
  size?: 'sm' | 'lg'
  class?: string
  title?: string
  onClick?: () => void
}

export function Button(props: ButtonProps) {
  const getVariantClass = () => {
    switch (props.variant) {
      case 'primary': return 'btn-primary'
      case 'secondary': return 'btn-secondary'
      case 'success': return 'btn-success'
      case 'danger': return 'btn-danger'
      case 'warning': return 'btn-warning'
      case 'info': return 'btn-info'
      case 'outline-primary': return 'btn-outline-primary'
      case 'outline-danger': return 'btn-outline-danger'
      default: return 'btn-primary'
    }
  }

  const getSizeClass = () => {
    switch (props.size) {
      case 'sm': return 'btn-sm'
      case 'lg': return 'btn-lg'
      default: return ''
    }
  }

  const classes = [
    'btn',
    getVariantClass(),
    getSizeClass(),
    props.class
  ].filter(Boolean).join(' ')

  return (
    <button 
      class={classes}
      type={props.type || 'button'}
      title={props.title}
      onClick={props.onClick}
    >
      {props.children}
    </button>
  )
}

export default Button
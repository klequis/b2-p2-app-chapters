import type { ParentProps } from 'solid-js'

type Mode = 'primary' | "success" | "warning" | "danger" | "info"

export function Alert(props: ParentProps & { mode?: Mode }) {
  const mode = props.mode || 'primary'
  
  const getAlertClasses = () => {
    const baseClasses = 'px-4 py-3 rounded-md border mb-4'
    
    switch (mode) {
      case 'success':
        return `${baseClasses} bg-green-50 border-green-200 text-green-800`
      case 'warning':
        return `${baseClasses} bg-yellow-50 border-yellow-200 text-yellow-800`
      case 'danger':
        return `${baseClasses} bg-red-50 border-red-200 text-red-800`
      case 'info':
        return `${baseClasses} bg-blue-50 border-blue-200 text-blue-800`
      case 'primary':
      default:
        return `${baseClasses} bg-blue-50 border-blue-200 text-blue-800`
    }
  }
  
  return (
    <div class={getAlertClasses()} role="alert">
      {props.children}
    </div>
  )
}
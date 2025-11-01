import { JSX } from 'solid-js'

interface AlertWarningProps {
  children: JSX.Element
}

export default function AlertWarning(props: AlertWarningProps) {
  return (
    <div class="alert alert-warning py-2">
      {props.children}
    </div>
  )
}
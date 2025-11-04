import { JSX } from 'solid-js'
import styles from './filename.module.css'

interface FilenameProps {
  text: string
  large?: boolean
  small?: boolean
  class?: string
}

export function Filename(props: FilenameProps) {
  const getSizeClass = () => {
    if (props.large) return styles.filenameLg
    if (props.small) return styles.filenameSm
    return ''
  }

  return (
    <div 
      class={`${styles.filename} ${getSizeClass()} ${props.class || ''}`}
    >
      {props.text}
    </div>
  )
}
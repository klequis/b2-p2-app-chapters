import { log } from './log'

export function isArray(name: string, value: any) {
  const result = Array.isArray(value)
  result 
    ? log('yellow', `${name}:isArray`, { value, result })
    : log('red', `${name}:isArray`, { value, result })
}
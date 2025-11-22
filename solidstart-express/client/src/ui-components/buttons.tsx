import { createEffect, createSignal } from 'solid-js'
import { A } from '@solidjs/router'
import Trash2 from 'lucide-solid/icons/trash-2'
import CircleAlert from 'lucide-solid/icons/circle-alert'
import { Test1 } from '~/components/test/test1'
import { Test2 } from '~/components/test/test2'

export function Buttons() {
  const [active, setActive] = createSignal(false)
  createEffect(() => {
    // setActive(!active())
    console.log('toggleActive:', active())
  })

  return (
    <>
      <h2>Buttons</h2>
      <button class="btn-success btn-xs">Success Outline</button>
      <button class="btn-success btn-sm">Success Outline</button>
      <button class="btn-success btn-md">Success Outline</button>
      <button class="btn-success btn-lg">Success Outline</button>
    </>
  )
}

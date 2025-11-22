import { createEffect, createSignal } from 'solid-js'
import { A } from '@solidjs/router'
import Trash2 from 'lucide-solid/icons/trash-2'
import CircleAlert from 'lucide-solid/icons/circle-alert'


export function Buttons() {
  const [active, setActive] = createSignal(false)
  createEffect(() => {
    // setActive(!active())
    console.log('toggleActive:', active())
  })

  return (
    <>
    <div>{active() ? 'Active' : 'Inactive'}</div>
      <div>
        {/* <A href="#" class="btn btn-success">Success Active</A> */}
        {/* <hr /> */}
        <div>
        <button class="btn-success-xs">Success xs</button>
        <button class="btn-success-sm">Success sm</button>
        <button class="btn-success-md">Success md</button>
        <button class="btn-success-lg">Success lg</button>
        </div>
      </div>
      <div> 
        <button class="btn-warn-xs">Warn xs</button>
        <button class="btn-warn-sm">Warn sm</button>
        <button class="btn-warn-md">Warn md</button>
        <button class="btn-warn-lg">Warn lg</button>
      </div>
      <div> 
        <button class="btn-danger-xs">Danger xs</button>
        <button class="btn-danger-sm">Danger sm</button>
        <button class="btn-danger-md">Danger md</button>
        <button class="btn-danger-lg">Danger lg</button>
      </div>
      <div >
        <button ><Trash2 /></button>
        <button ><CircleAlert /></button>
        
      </div>
    </>
  )
}

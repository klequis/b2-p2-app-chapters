import { Small } from './small'
import { SmallPlus } from './small-plus'

export function Nav() {
  return (
    // <div class="rounded-md px-2 py-1.5 mb-4 shadow">
      <>
      <div class="sm:hidden">
        <Small />
      </div>
      <div class="hidden sm:block mb-2">
        <SmallPlus />
      </div>
      </>
    // </div>
  )
}

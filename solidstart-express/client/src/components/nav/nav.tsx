import { Component } from '../component/component'
import { Small } from './small'
import { SmallPlus } from './small-plus'

export function Nav() {
  return (
    <Component filename="components/nav.tsx" initialState="open" isRouteRoot={false} title="Navigation">
      <div>
        <div class="sm:hidden">
          <Small />
        </div>
        <div class="hidden sm:block">
          <SmallPlus />
        </div>
      </div>
    </Component>
  )
}

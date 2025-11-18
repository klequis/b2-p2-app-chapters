import { Component } from '../component/component'
import { MobileNav } from './small'
import { NotPhoneNav } from './small-plus'

export function Nav() {
  return (
    <Component filename="components/nav.tsx" initialState="open">
      <div class="bg-orange-100 sm:bg-red-100 md:bg-green-100 lg:bg-blue-100 xl:bg-purple-100 2xl:bg-pink-100">
        <div class="sm:hidden">
          <MobileNav />
        </div>
        <div class="hidden sm:block">
          <NotPhoneNav />
        </div>
      </div>
    </Component>
  )
}

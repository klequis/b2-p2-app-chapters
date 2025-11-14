import { A } from '@solidjs/router'
import { Component } from '../component/component'
import { createSignal, For } from 'solid-js'
import { navData } from './nav-data'

/*

  - an active nav-group-item is one having a href that matches the current path in the browser's address bar
  - an inactive nav-group-item is one not matching the current path
  - when hovered 


  - nav-group
    - is a div
  - nav-group-title
    - is a div in nav-group
  - nav-group-items
    is a div in nav-group
  - nav-group-item
    - is a link in nav-group-items
    - has 3 states: active, inactive, hovered
    - inactive state:
      - has white background and blue text
    - active state:
      - has blue background and white text
    - hovered state:
      - has light blue background and dark blue text
*/



export function Nav() {
  const [isExpanded, setIsExpanded] = createSignal(true)
  const [isExpanded2, setIsExpanded2] = createSignal(true)

  const toggleGroup = () => {
    setIsExpanded((prev) => !prev)
  }

  const toggleGroup2 = () => {
    setIsExpanded2((prev) => !prev)
  }

  return (
    <Component filename="components/nav.tsx" initialState="open">
      <nav class="py-2">
        <div class="flex gap-4">
          <div id="nav-group-1" class="nav-group">
            <div class="nav-group-title cursor-pointer" onClick={toggleGroup}>
              Group One
            </div>
            <div id="nav-group-items" class={`nav-group-items ${isExpanded() ? 'max-h-96' : 'max-h-0'}`}>
              <A href="#" class="nav-group-item">Item 1</A>
              <A href="#" class="nav-group-item">Item 2</A>
              <A href="#" class="nav-group-item">Item 3</A>
              <A href="#" class="nav-group-item">Item 4</A>
            </div>
          </div>
          <div id="nav-group-2" class="nav-group">
            <div class="nav-group-title cursor-pointer" onClick={toggleGroup2}>
              Group Two
            </div>
            <div id="nav-group-items" class={`nav-group-items ${isExpanded2() ? 'max-h-96' : 'max-h-0'}`}>
              <A href="#" class="nav-group-item">Item 1</A>
              <A href="#" class="nav-group-item">Item 2</A>
              <A href="#" class="nav-group-item">Item 3</A>
              <A href="#" class="nav-group-item">Item 4</A>
            </div>
          </div>
        </div>
      </nav>
    </Component>
  )
}

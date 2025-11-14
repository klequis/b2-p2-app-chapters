import { A } from '@solidjs/router'
import { Component } from '../component/component'
import { createSignal, For, Show } from 'solid-js'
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

function NavGroup(props: NavGroupProps) {
  const [isOpen, setIsOpen] = createSignal(true)
  const toggleIsOpen = () => {
    setIsOpen((prev) => !prev)
  }
  return (
    <>
      
      <Show when={isOpen()}>
        <div
          class="bg-blue-100 border border-blue-900 p-2 m-2"
          onClick={toggleIsOpen}
        >
          {props.group.groupName} - open
        </div>
        <div class="flex flex-col p-2 m-2 bg-blue-100 border border-blue-900">
          <For each={props.group.links}>
            {(link) => (
              <A href={link.href} class="border border-blue-600 p-1 m-1">
                {link.text}
              </A>
            )}
          </For>
        </div>
      </Show>
      <Show when={!isOpen()}>
        <div class="bg-red-200 border border-red-900">
          <div
            class="bg-blue-100 border border-blue-900 p-2 m-2"
            onClick={toggleIsOpen}
          >
            {props.group.groupName} - closed
          </div>
        </div>
      </Show>
    </>
  )
}

export function Nav() {
  return (
    <Component filename="components/nav.tsx" initialState="open">
      <nav class="display flex flex-row py-2 bg-red-100">
        <For each={navData}>{(group) => <NavGroup group={group} />}</For>
      </nav>
    </Component>
  )
}

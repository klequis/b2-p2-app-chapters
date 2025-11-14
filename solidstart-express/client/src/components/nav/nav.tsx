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

function GroupTitle(props: { title: string }) {
  return (
    <div class="bg-blue-100 border border-blue-900 p-2 m-2">{props.title}</div>
  )
}

function GroupItem(props: { text: string; href: string }) {
  return (
    <A href={props.href} class="border border-blue-600 p-1 m-1">
      {props.text}
    </A>
  )
}

type NavGroup = {
  groupName: string
  links: Array<{ text: string; href: string }>
}

function NavGroup(props: { group: NavGroup }) {
  const [isOpen, setIsOpen] = createSignal(true)
  const toggleIsOpen = () => {
    setIsOpen((prev) => !prev)
  }
  return (
    <>
      <Show when={isOpen()}>
        <GroupTitle title={props.group.groupName} />
        <For each={props.group.links}>
          {(link) => <GroupItem text={link.text} href={link.href} />}
        </For>
      </Show>
      <Show when={!isOpen()}>
        <GroupTitle title={props.group.groupName} />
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

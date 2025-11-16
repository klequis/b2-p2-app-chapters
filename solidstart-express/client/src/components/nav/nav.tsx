import { For, Show, createEffect } from 'solid-js'
import { A, useNavigate, useLocation } from '@solidjs/router'
import { Component } from '../component/component'
import { createStore } from 'solid-js/store'
import { navGroups } from './nav-groups'

//* Store Data
function storeData() {
  return {
    openGroup: 0,
    numGroups: navGroups.length,
    groups: navGroups.map((group, idx) => ({
      ...group,
      index: idx,
    })),
  }
}

//* Create Store
const [store, setStore] = createStore(storeData())

//* Set Open Group
function setOpen(index: number) {
  if (store.openGroup === index) {
    setStore('openGroup', -1)
  } else {
    setStore('openGroup', index)
  }
}

//* Types
type Group = {
  index: number
  groupName: string
  displayName: string
  // open: boolean
  links: Array<{ text: string; href: string }>
}

function Group(props: { index: number }) {
  const isOpen = () => props.index === store.openGroup
  // const clsGroupBase = "" // `flex flex-col items-start gap-1 transition-all duration-700 ease-in-out overflow-hidden`
  // const clsOpen = `border shadow px-2 py-1`
  // const clsOpen = `border shadow px-2`
  const clsOpen = `font-bold bg-gray-600 text-white px-2`
  // 
  return (
    <div class={`pt-2 ${isOpen() ? clsOpen : ''}`}>
      <Title idx={props.index} />
      <div
        class={`transition-all duration-700 ease-in-out ${
          isOpen() ? 'opacity-100 max-h-96' : 'opacity-0 max-h-0'
        }`}
      >
        <Show when={isOpen()}>
          <Items idx={props.index} />
        </Show>
      </div>
    </div>
  )
}

function Title(props: { idx: number }) {
  const clsTitle = 'nav-group-title pl-2 pr-2'
  return (
    <div
      class={`${clsTitle}`}
      // onClick={() => setOpen(store.groups[props.idx].index)}
      onclick={() => setOpen(props.idx)}
    >
      {store.groups[props.idx].groupName}
    </div>
  )
}

function Items(props: { idx: number }) {
  const navigate = useNavigate()
  const location = useLocation()
  
  const handleSelectChange = (e: Event) => {
    const target = e.target as HTMLSelectElement
    if (target.value) {
      navigate(target.value)
    }
  }

  return (
    <>
      {/* Desktop: 2-column grid */}
      <div class="hidden md:grid grid-cols-2 gap-2 mt-3 pb-3">
        <For each={store.groups[props.idx].links}>
          {(link) => <Item text={link.text} href={link.href} />}
        </For>
      </div>
      
      {/* Mobile: Select dropdown */}
      <div class="block md:hidden mt-3 pb-3">
        <select 
          class="px-2 py-1 border border-gray-300 rounded text-xs bg-gray-600 text-white w-auto min-w-fit"
          onChange={handleSelectChange}
          value={location.pathname}
        >
          <option value="">Select page...</option>
          <For each={store.groups[props.idx].links}>
            {(link) => <option value={link.href}>{link.text}</option>}
          </For>
        </select>
      </div>
    </>
  )
}

function Item(props: { text: string; href: string }) {
  return <Link href={props.href} text={props.text} />
}

function Link(props: { href: string; text: string }) {
  const clsItm = `text-xs p-1`
  const clsItemActive = `text-white bg-blue-600`
  // const clsItemInactive = `text-blue-600 hover:text-blue-800 bg-blue-100`
  const clsItemInactive = `hover:text-blue-800 hover:bg-blue-100`
  return (
    <A
      href={props.href}
      class={`${clsItm}`}
      inactiveClass={`${clsItemInactive}`}
      activeClass={`${clsItemActive}`}
      end
    >
      {props.text}
    </A>
  )
}

export function Nav() {
  // createEffect(() => {
  //   console.log('navData:', navStoreData())
  //   const len = Array.from(navData.groups).length
  //   console.log('navData groups length:', len)
  // })
  // const clsNav = `flex flex-row items-start gap-1`
  const clsNav = `flex flex-row items-start gap-1 transition-all duration-700 ease-in-out`
  return (
    <Component filename="components/nav.tsx" initialState="open">
      <nav class={clsNav}>
        <For each={navGroups}>{(group, idx) => <Group index={idx()} />}</For>
      </nav>
    </Component>
  )
}

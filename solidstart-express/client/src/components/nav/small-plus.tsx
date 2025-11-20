import { createEffect, createSignal, For, Show } from 'solid-js'
import { A, useLocation } from '@solidjs/router'
import { createStore } from 'solid-js/store'
import { navGroups } from './nav-groups'

//* Store Data
function storeData() {
  return {
    openGroup: -1,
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

//* Check if a group contains the active route
function findGroupWithActiveRoute(pathname: string) {
  return navGroups.findIndex(group => 
    group.links.some(link => link.href === pathname)
  )
}

function Group(props: { index: number }) {
  const isOpen = () => props.index === store.openGroup
  
  return (
    <div class="inline-block">
      <button
        class={`px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
          isOpen() 
            ? 'bg-slate-500 text-white' 
            : 'text-slate-100 hover:text-white hover:bg-slate-600'
        }`}
        onclick={() => setOpen(props.index)}
      >
        {store.groups[props.index].groupName}
      </button>
    </div>
  )
}

export function SmallPlus() {
  const [colNum, setColNum] = createSignal(3)
  // const [menuItemsOpen, setMenuItemsOpen] = createSignal(false)
  const location = useLocation()
  
  // Keep dropdown open if it contains the active route
  createEffect(() => {
    const activeGroupIndex = findGroupWithActiveRoute(location.pathname)
    // setMenuItemsOpen(store.openGroup >= 0)
    if (activeGroupIndex !== -1) {
      setStore('openGroup', activeGroupIndex)
    }
  })
  
  createEffect(() => {
    const grp = store.groups[store.openGroup]
    if (grp) {
      setColNum(grp.dropdownCols)
    }
  })
  
// <nav class="flex flex-row bg-slate-600 shadow rounded-md">
// open ? rounded-t-md : rounded-md
//  ${menuItemsOpen() ? 'rounded-t-md' : 'rounded-md'}
  
  return (
    <div>
      <nav class={`flex flex-row bg-slate-600 shadow ${store.openGroup >= 0 ? 'rounded-t-md' : 'rounded-md' }`}>
        <For each={navGroups}>{(group, idx) => <Group index={idx()} />}</For>
      </nav>
      
      <Show when={store.openGroup >= 0}>
        <div class="w-full bg-slate-500 rounded-b p-2 inline-block">
          <div 
            class={`grid ${colNum() === 3 ? 'gap-x-1 gap-y-1' : 'gap-x-2 gap-y-1'}`}
            style={{ "grid-template-columns": `repeat(${colNum()}, minmax(max-content, 1fr))` }}
          >
            <For each={store.groups[store.openGroup].links}>
              {(link) => (
                <A
                  href={link.href}
                  class="block px-2 py-1.5 text-xs rounded whitespace-nowrap bg-slate-600 border border-slate-600"
                  inactiveClass="text-slate-100 hover:bg-slate-500 hover:text-white"
                  activeClass="bg-white hover:bg-slate-100"
                  end
                >
                  {link.text}
                </A>
              )}
            </For>
          </div>
        </div>
      </Show>
    </div>
  )
}

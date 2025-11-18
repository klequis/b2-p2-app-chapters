import { createEffect, createSignal, For, Show } from 'solid-js'
import { A } from '@solidjs/router'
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

function Group(props: { index: number }) {
  const isOpen = () => props.index === store.openGroup
  
  return (
    <div class="inline-block">
      <button
        class={`px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap text-gray-700 ${
          isOpen() 
            ? 'bg-gray-300' 
            : 'hover:text-blue-600'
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
  
  createEffect(() => {
    const grp = store.groups[store.openGroup]
    if (grp) {
      setColNum(grp.dropdownCols)
    }
  })
  
  return (
    <div class="inline-block">
      <nav class="flex flex-row bg-gray-200">
        <For each={navGroups}>{(group, idx) => <Group index={idx()} />}</For>
      </nav>
      
      <Show when={store.openGroup >= 0}>
        <div class="bg-gray-300 border border-gray-200 border-t-0 rounded-b p-2 inline-block">
          <div 
            class={`grid ${colNum() === 3 ? 'gap-x-1 gap-y-1' : 'gap-x-2 gap-y-1'}`}
            style={{ "grid-template-columns": `repeat(${colNum()}, minmax(max-content, 1fr))` }}
          >
            <For each={store.groups[store.openGroup].links}>
              {(link) => (
                <A
                  href={link.href}
                  class="block px-3 py-1.5 text-xs rounded whitespace-nowrap"
                  inactiveClass="text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                  activeClass="text-white bg-blue-600 hover:bg-blue-700"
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

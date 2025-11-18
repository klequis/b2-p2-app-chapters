import { For, Show } from 'solid-js'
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
      <div class={`${isOpen() ? 'bg-white border border-gray-200 rounded shadow-lg' : ''}`}>
        <button
          class={`px-2 py-1 text-xs font-medium transition-colors ${
            isOpen() 
              ? 'text-blue-600 bg-blue-50 rounded-t' 
              : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded'
          }`}
          onclick={() => setOpen(props.index)}
        >
          {store.groups[props.index].groupName}
        </button>
        
        <Show when={isOpen()}>
          <div class="min-w-[200px]">
            <div class="py-1 grid grid-cols-1 md:grid-cols-3 gap-x-2">
              <For each={store.groups[props.index].links}>
                {(link) => (
                  <A
                    href={link.href}
                    class="block px-3 py-1.5 text-xs hover:bg-blue-50"
                    inactiveClass="text-gray-700 hover:text-blue-700"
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
    </div>
  )
}

export function NotPhoneNav() {
  return (
    <nav class="flex flex-row flex-wrap items-start gap-1">
      <For each={navGroups}>{(group, idx) => <Group index={idx()} />}</For>
    </nav>
  )
}

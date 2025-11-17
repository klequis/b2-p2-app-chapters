import { A } from '@solidjs/router'
import { createSignal, For, Show, createEffect } from 'solid-js'
import { useLocation } from '@solidjs/router'
import { ButtonLink } from '~/components/buttons/button-link'

type Item = {
  active: boolean
  text: string
  href: string
}

const items: Item[] = [
  {
    active: true,
    text: 'home',
    href: '/',
  },
  {
    active: false,
    text: 'about',
    href: '/about',
  },
  {
    active: false,
    text: 'users',
    href: '/users',
  },
  {
    active: false,
    text: 'cars',
    href: '/cars',
  },
]

function getCurrentItem(path: string = '/') {
  console.log('path:', path)
  const idx = items.findIndex((item) => item.href === path)
  const r = items[idx]
  // console.log('r:', r)
  return r
}

export default function NavGroup() {
  const loc = useLocation()
  // const [activeIdx, setActiveIdx] = createSignal(getActiveItem())
  // const [activeItem, setActiveItem] = createSignal(items[activeIdx()])
  // const location = useLocation()
  const [currentItem, setCurrentItem] = createSignal(getCurrentItem(loc.pathname))
  
  // const [pathname, setPathname] = createSignal(loc.pathname)
  const [showAll, setShowAll] = createSignal(false)

  createEffect(() => {
    // console.log('prev:', currentItem())
    setCurrentItem(getCurrentItem(loc.pathname))
    console.log('currentItem:', currentItem())
    // console.log('new:', currentItem())

  })

  return (
    <div class="w-fit border border-gray-300 rounded shadow bg-white overflow-hidden">
      <div class="px-2 py-1.5 border-b border-gray-200">
        <Title />
      </div>

      <div class="p-2">
        <Show when={showAll()}>
          <div class="flex flex-col gap-1 mb-2">
            <For each={items}>
              {(item, idx) => (
                <ButtonLink size="xs" href={item.href} text={item.text} />
              )}
            </For>
          </div>
        </Show>

        <Show when={!showAll()}>
          <div class="mb-2">
            <ButtonLink
              size="xs"
              href={currentItem().href}
              // text={currentItem().text}
              text="hi"
            />
          </div>
        </Show>
      </div>

      <button
        class="w-full flex justify-center items-center border-t border-gray-200 pt-1.5 hover:bg-gray-50 transition-colors cursor-pointer"
        onClick={() => setShowAll(!showAll())}
        aria-label={showAll() ? 'Collapse menu' : 'Expand menu'}
      >
        <svg
          class={`w-3.5 h-3.5 text-gray-600 transition-transform duration-200 ${
            showAll() ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
    </div>
  )
}

function Title() {
  return <div class="text-sm font-semibold text-gray-700">Nav Group Title</div>
}

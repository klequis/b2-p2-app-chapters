import { A } from '@solidjs/router'
import { createSignal, For, Show } from 'solid-js'

const items = [
  {
    active: true,
    text: 'home',
    href: '/home',
  },
  {
    active: false,
    text: 'about',
    href: '/about',
  },
  {
    active: false,
    text: 'contact',
    href: '/contact',
  },
  {
    active: false,
    text: 'blog',
    href: '/blog',
  },
  {
    active: false,
    text: 'services',
    href: '/services',
  },
  {
    active: false,
    text: 'products',
    href: '/products',
  },
  {
    active: false,
    text: 'faq',
    href: '/faq',
  },
  {
    active: false,
    text: 'support',
    href: '/support',
  },
  {
    active: false,
    text: 'terms',
    href: '/terms',
  },
  {
    active: false,
    text: 'privacy',
    href: '/privacy',
  },
]

function getActiveItem() {
  return items.findIndex((item) => item.active)
}

export default function NavGroup() {
  const [activeIdx, setActiveIdx] = createSignal(getActiveItem())
  const [activeItem, setActiveItem] = createSignal(items[activeIdx()])
  const [showAll, setShowAll] = createSignal(false)
  const clsLink =
    'text-sm px-1 py-0.5 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors inline-block text-center'

  //   const [activeItem, setActiveItem] = createSignal("home")
  return (
    <div class="w-fit border p-4 space-y-4">
      <Title />
      <Show when={showAll()}>
        <div class="grid grid-cols-2 gap-2">
          <For each={items}>
            {(item, idx) => (
              <div
                class={`${
                  idx() === activeIdx()
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-black'
                } text-sm px-1 py-0.5 rounded hover:bg-blue-600 hover:text-white transition-colors text-center cursor-pointer`}
                onClick={() => {
                  setActiveIdx(idx())
                  setActiveItem(item)
                  setShowAll(false)
                }}
              >
                {item.text}
              </div>
            )}
          </For>
        </div>
      </Show>
      <Show when={!showAll()}>
        <div class="text-red-500">
          <A href={activeItem().href} class={clsLink}>
            {activeItem().text}
          </A>
        </div>
      </Show>
      <div
        class="flex justify-center border-t pt-1"
        onClick={() => setShowAll(!showAll())}
      >
        <svg
          class="w-4 h-4"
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
      </div>
    </div>
  )
}

function Title() {
  return <div class="text-md font-bold">Nav Group Title</div>
}

/*
<For each={items}>
          {(item) => (
            <a
              href={`/${item}`}
              class="block p-2 hover:bg-blue-100 hover:text-blue-800"
            >
              {item.name}
            </a>
          )}
        </For>
*/

import { For, Show, createSignal } from 'solid-js'
import { A } from '@solidjs/router'
import { navGroups } from './nav-groups'

function HamburgerButton(props: { isOpen: boolean; onClick: () => void }) {
  return (
    <button
      onClick={props.onClick}
      class="p-2 text-gray-700 hover:bg-gray-100 rounded-md"
      aria-label="Toggle menu"
    >
      <svg
        class="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <Show
          when={!props.isOpen}
          fallback={
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          }
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </Show>
      </svg>
    </button>
  )
}

export function MobileNav() {
  const [isOpen, setIsOpen] = createSignal(false)
  const [activeGroup, setActiveGroup] = createSignal<number | null>(null)

  const toggleMenu = () => setIsOpen(!isOpen())
  const toggleGroup = (index: number) => {
    setActiveGroup(activeGroup() === index ? null : index)
  }

  return (
    <div>
      <HamburgerButton isOpen={isOpen()} onClick={toggleMenu} />

      {/* Mobile Menu */}
      <Show when={isOpen()}>
        <div class="absolute top-14 left-0 right-0 bg-white border-b border-gray-200 shadow-lg z-50">
          <div class="p-4 space-y-2">
            <For each={navGroups}>
              {(group, idx) => (
                <div class="border-b border-gray-100 pb-2">
                  {/* Group Title */}
                  <button
                    onClick={() => toggleGroup(idx())}
                    class="w-full flex justify-between items-center py-2 px-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded"
                  >
                    <span>{group.groupName}</span>
                    <svg
                      class={`w-4 h-4 transition-transform ${
                        activeGroup() === idx() ? 'rotate-180' : ''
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

                  {/* Group Links */}
                  <Show when={activeGroup() === idx()}>
                    <div class="pl-4 pt-2 space-y-1">
                      <For each={group.links}>
                        {(link) => (
                          <A
                            href={link.href}
                            class="block py-2 px-3 text-sm rounded"
                            activeClass="bg-blue-600 text-white"
                            inactiveClass="text-gray-600 hover:bg-blue-50 hover:text-blue-700"
                            onClick={() => setIsOpen(false)}
                            end
                          >
                            {link.text}
                          </A>
                        )}
                      </For>
                    </div>
                  </Show>
                </div>
              )}
            </For>
          </div>
        </div>
      </Show>
    </div>
  )
}

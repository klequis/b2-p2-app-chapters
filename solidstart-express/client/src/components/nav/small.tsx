import { For, Show, createSignal, onCleanup, createEffect } from 'solid-js'
import { A, useLocation } from '@solidjs/router'
import { navGroups } from './nav-groups'

function HamburgerButton(props: { isOpen: boolean; onClick: () => void }) {
  return (
    <button
      onClick={props.onClick}
      class="p-2 text-slate-100 hover:bg-slate-600 rounded-md"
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

export function Small() {
  const [isOpen, setIsOpen] = createSignal(false)
  const [activeGroup, setActiveGroup] = createSignal<number | null>(null)
  const location = useLocation()

  const toggleMenu = () => setIsOpen(!isOpen())
  const toggleGroup = (index: number) => {
    setActiveGroup(activeGroup() === index ? null : index)
  }

  // Find active group and link
  const getActiveBreadcrumb = () => {
    const currentPath = location.pathname
    for (const group of navGroups) {
      const activeLink = group.links.find(link => link.href === currentPath)
      if (activeLink) {
        return (
          <>
            {group.displayName}
            <svg class="w-4 h-4 mx-1 inline" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 5l7 7-7 7V5z"/>
            </svg>
            {activeLink.text}
          </>
        )
      }
    }
    return 'Menu'
  }

  // Close menu when clicking outside
  const handleClickOutside = (event: MouseEvent) => {
    const target = event.target as HTMLElement
    if (isOpen() && !target.closest('.mobile-menu-container')) {
      setIsOpen(false)
    }
  }

  // Add event listener when menu is open
  if (typeof window !== 'undefined') {
    document.addEventListener('click', handleClickOutside)
    onCleanup(() => {
      document.removeEventListener('click', handleClickOutside)
    })
  }

  return (
    <div class="mobile-menu-container">
      <button
        onClick={toggleMenu}
        class="p-2 text-slate-100 hover:bg-slate-600 rounded-md flex items-center gap-2"
        aria-label="Toggle menu"
      >
        <svg
          class="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <Show
            when={!isOpen()}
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
        <span class="text-sm font-medium">{getActiveBreadcrumb()}</span>
      </button>

      {/* Mobile Menu */}
      <Show when={isOpen()}>
        <div class="absolute top-14 left-0 right-0 bg-slate-600 border-b border-slate-500 shadow-lg z-50">
          <div class="p-2 space-y-1">
            <For each={navGroups}>
              {(group, idx) => (
                <div class="border-b border-slate-500 pb-1">
                  {/* Group Title */}
                  <button
                    onClick={() => toggleGroup(idx())}
                    class="w-full flex justify-between items-center py-1 px-2 text-sm font-semibold text-slate-100 hover:bg-slate-500 rounded"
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
                    <div class="pl-3 pt-1 space-y-0.5">
                      <For each={group.links}>
                        {(link) => (
                          <A
                            href={link.href}
                            class="block py-1 px-2 text-sm rounded"
                            activeClass="bg-white text-slate-900"
                            inactiveClass="text-slate-100 hover:bg-slate-500 hover:text-white"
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

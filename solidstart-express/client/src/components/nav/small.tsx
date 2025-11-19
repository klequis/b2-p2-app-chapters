import { For, Show, createSignal, onCleanup, createEffect } from 'solid-js'
import { A, useLocation } from '@solidjs/router'
import { navGroups } from './nav-groups'
// import { DropdownChevron } from '~/icons/dropdown-chevron'
import { BreadcrumbChevron } from '~/icons/breadcrumb-chevron'
import Menu from 'lucide-solid/icons/menu';
import ChavronDown from 'lucide-solid/icons/chevron-down';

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
            <BreadcrumbChevron />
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
        class="px-2 py-0.5 text-slate-700 hover:bg-slate-600 hover:text-slate-100 rounded-md flex items-center gap-2"
        aria-label="Toggle menu"
      >
        <Menu class="text-slate-700 hover:text-white" />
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
                    {/* <DropdownChevron isOpen={activeGroup() === idx()} /> */}
                    <ChavronDown
                      // fill="yellow"
                      // strokeWidth={0}
                      class={`transform transition-transform duration-200 ${
                        activeGroup() === idx() ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Group Links */}
                  <Show when={activeGroup() === idx()}>
                    <div class="pl-3 pt-1 space-y-0.5">
                      <For each={group.links}>
                        {(link) => (
                          <A
                            href={link.href}
                            class="block py-1 px-2 text-sm rounded"
                            activeClass="bg-white"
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

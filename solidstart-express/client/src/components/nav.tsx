import { A } from '@solidjs/router'
import { Component } from './component'
import { createSignal, onCleanup } from 'solid-js'

const navigationData = [
  {
    groupName: 'main',
    displayName: 'Main',
    links: [
      { text: 'Home', href: '/' },
      { text: 'About', href: '/about' }
    ]
  },
  {
    groupName: 'users',
    displayName: '/users:',
    links: [
      { text: 'Users', href: '/users' },
      { text: 'Add User', href: '/users/add' },
      { text: 'Users Submission Demo', href: '/users/use-submission-demo' }
    ]
  },
  {
    groupName: 'cars',
    displayName: '/cars:',
    links: [
      { text: 'Cars', href: '/cars' }
    ]
  },
  {
    groupName: 'actions',
    displayName: '/actions:',
    links: [
      { text: 'With JS', href: '/actions/with-js' },
      { text: 'No JS', href: '/actions/no-js' },
      { text: 'Dot With', href: '/actions/dot-with' }
    ]
  },
  {
    groupName: 'submissions',
    displayName: '/submissions:',
    links: [
      { text: 'Submissions', href: '/submissions/subs' },
      { text: 'Submission Input', href: '/submissions/sub-input' },
      { text: 'Submission Result', href: '/submissions/sub-result' },
      { text: 'Submission Error', href: '/submissions/sub-error' },
      { text: 'Submission URL', href: '/submissions/sub-url' },
      { text: 'Submission Pending', href: '/submissions/sub-pending' }
    ]
  },
  {
    groupName: 'errors',
    displayName: '/errors:',
    links: [
      { text: 'Action Throw', href: '/errors/action-throw' },
      { text: 'Action Try Throw Catch Rethrow', href: '/errors/action-try-throw-catch-rethrow' },
      { text: 'Action Try Throw Catch Return', href: '/errors/action-try-throw-catch-return' },
      { text: 'Query Throw', href: '/errors/query-throw' },
      { text: 'Query Try Throw Catch Rethrow', href: '/errors/query-try-throw-catch-rethrow' },
      { text: 'Query Try Throw Catch Return', href: '/errors/query-try-throw-catch-return' }
    ]
  }
]

interface NavGroupProps {
  groupName: string;
  displayName: string;
  links: Array<{ text: string; href: string; }>;
  isCollapsed: boolean;
  onToggle: () => void;
}

function NavGroup(props: NavGroupProps) {
  let dropdownRef: HTMLDivElement | undefined;

  return (
    <div class="inline-block relative">
      <button
        class="inline-flex items-center hover:text-blue-600 focus:outline-none"
        onClick={props.onToggle}
      >
        <span>{props.displayName}</span>
        <span class="ml-1">{props.isCollapsed ? '▼' : '▾'}</span>
      </button>
      <div 
        ref={dropdownRef}
        class={`absolute bg-white border shadow-lg mt-1 py-1 origin-top
          transition-all duration-200 ease-in-out
          ${props.isCollapsed 
            ? 'opacity-0 scale-95 pointer-events-none' 
            : 'opacity-100 scale-100 pointer-events-auto'}`}
      >
        {props.links.map(link => (
          <A 
            href={link.href}
            class="block px-4 py-1 hover:bg-gray-100"
          >
            {link.text}
          </A>
        ))}
      </div>
    </div>
  );
}


export function Nav() {
  const [openGroup, setOpenGroup] = createSignal<string | null>(null)
  let navRef: HTMLElement | undefined;

  // Handle click outside
  const handleClickOutside = (event: MouseEvent) => {
    if (navRef && !navRef.contains(event.target as Node)) {
      setOpenGroup(null)
    }
  }

  // Add and remove click listener
  if (typeof window !== 'undefined') {
    document.addEventListener('click', handleClickOutside)
    onCleanup(() => {
      document.removeEventListener('click', handleClickOutside)
    })
  }

  const toggleGroup = (groupName: string) => {
    setOpenGroup(prev => prev === groupName ? null : groupName)
  }

  const isCollapsed = (groupName: string) => openGroup() !== groupName

  return (
    <Component filename="components/nav.tsx" defaultCollapsed="open">
      <nav class="py-2" ref={navRef}>
        <div class="flex items-center space-x-2">
          {navigationData.map((group, index) => (
            <>
              <NavGroup
                groupName={group.groupName}
                displayName={group.displayName}
                links={group.links}
                isCollapsed={isCollapsed(group.groupName)}
                onToggle={() => toggleGroup(group.groupName)}
              />
              {index < navigationData.length - 1 && (
                <span class="text-gray-400">•</span>
              )}
            </>
          ))}
        </div>
      </nav>
    </Component>
  )
}

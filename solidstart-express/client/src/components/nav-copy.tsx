import { A } from '@solidjs/router'
import { Component } from './component/component'
import { createSignal, For } from 'solid-js'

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

interface NavItemProps {
  text: string;
  href: string;
}

function NavItem(props: NavItemProps) {
  return (
    <A 
      href={props.href}
      class="text-sm text-blue-600 hover:text-blue-800 hover:underline whitespace-nowrap"
    >
      {props.text}
    </A>
  );
}

interface NavGroupProps {
  groupName: string;
  displayName: string;
  links: Array<{ text: string; href: string; }>;
  isCollapsed: boolean;
  onToggle: () => void;
}

/*

  - an active nav-group-item is one having a href that matches the current path in the browser's address bar
  - an inactive nav-group-item is one not matching the current path
  - when hovered 


  - nav-group
    - is a div
  - nav-group-title
    - is a div in nav-group
  - nav-group-items
    is a div in nav-group
  - nav-group-item
    - is a link in nav-group-items
    - has 3 states: active, inactive, hovered
    - inactive state:
      - has white background and blue text
    - active state:
      - has blue background and white text
    - hovered state:
      - has light blue background and dark blue text

  
  
*/


function NavGroup(props: NavGroupProps) {
  return (
    <div class="relative">
      <button
        class={`nav-menu-button ${!props.isCollapsed ? 'active' : ''}`}
        onClick={props.onToggle}
      >
        <span>{props.displayName}</span>
        <span class="ml-2 text-xs">{props.isCollapsed ? '▼' : '▲'}</span>
      </button>
      <div 
        class={`bg-white rounded-md border border-gray-200`}
        // class={`absolute top-full left-0 mt-1 overflow-hidden transition-all duration-200 ease-in-out bg-white border 
        // border-gray-200 rounded-md shadow-sm z-10
        //   ${props.isCollapsed 
        //     ? 'max-h-0 opacity-0 border-0' 
        //     : 'max-h-96 opacity-100'}`}
      >
        <div class="flex flex-col gap-1 p-2 min-w-max">
          <For each={props.links}>
            {(link) => <NavItem text={link.text} href={link.href} />}
          </For>
        </div>
      </div>
    </div>
  );
}


export function Nav() {
  const [openGroup, setOpenGroup] = createSignal<string | null>(null)

  const toggleGroup = (groupName: string) => {
    setOpenGroup(prev => prev === groupName ? null : groupName)
  }

  const isCollapsed = (groupName: string) => openGroup() !== groupName

  return (
    <Component filename="components/nav.tsx" initialState="open">
      <nav class="py-2">
        <div class="flex flex-wrap gap-4">
          {navigationData.map((group) => (
            <NavGroup
              groupName={group.groupName}
              displayName={group.displayName}
              links={group.links}
              isCollapsed={isCollapsed(group.groupName)}
              onToggle={() => toggleGroup(group.groupName)}
            />
          ))}
        </div>
      </nav>
    </Component>
  )
}

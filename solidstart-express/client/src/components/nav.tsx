import { A } from '@solidjs/router'
import { Component } from './component'
import { createSignal } from 'solid-js'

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
  return (
    <div class={`nav-group ${props.isCollapsed ? 'collapsed' : 'expanded'}`}>
      <div
        id="tmp"
        class={`nav-group-header flex items-center justify-between py-2 ${props.isCollapsed ? 'collapsed' : 'expanded'}`}
        onClick={props.onToggle}
      >
        <span class="flex-1">{props.displayName}</span>
        <span class={`nav-group-toggle ${props.isCollapsed ? 'collapsed' : ''}`}>
          {props.isCollapsed ? '▸' : '▾'}
        </span>
      </div>
      <div class={`nav-links pt-0 ${props.isCollapsed ? 'hidden' : ''}`}>
        {props.links.map(link => (
          <A href={link.href}>{link.text}</A>
        ))}
      </div>
    </div>
  );
}


export function Nav() {
  const [collapsedGroups, setCollapsedGroups] = createSignal<Set<string>>(
    new Set(['users', 'cars', 'actions', 'submissions', 'errors'])
  )

  const toggleGroup = (groupName: string) => {
    setCollapsedGroups(prev => {
      const newSet = new Set(prev)
      if (newSet.has(groupName)) {
        newSet.delete(groupName)
      } else {
        newSet.add(groupName)
      }
      return newSet
    })
  }

  const isCollapsed = (groupName: string) => collapsedGroups().has(groupName)

  return (
    <Component filename="components/nav.tsx">
      <nav class="nav-container">
        {navigationData.map(group => (
          <NavGroup
            groupName={group.groupName}
            displayName={group.displayName}
            links={group.links}
            isCollapsed={isCollapsed(group.groupName)}
            onToggle={() => toggleGroup(group.groupName)}
          />
        ))}
      </nav>
    </Component>
  )
}

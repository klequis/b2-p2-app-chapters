import { For, Show, createEffect } from 'solid-js'
import { A } from '@solidjs/router'
import { Component } from '../component/component'
import { createStore } from 'solid-js/store'
import { navGroups } from './nav-groups'
import { Link } from '~/components/link'

type NavGroup = {
  index: number
  groupName: string
  displayName: string
  open: boolean
  links: Array<{ text: string; href: string }>
}

// const navHeight = '4rem'

function NavSpacer() {
  // return <div class="nav-spacer"}>
  return <div class="nav-spacer"></div>
}

function GroupItem(props: { text: string; href: string }) {
  return (
    <div class="nav-group-item">
      <Link href={props.href} text={props.text} />
    </div>
  )
}

function navStoreData() {
  return {
    openGroup: 0,
    groups: navGroups.map((group, idx) => ({
      ...group,
      open: idx === 0 ? true : false,
      index: idx,
    })),
  }
}

const [navData, setNavData] = createStore(navStoreData())

function setOpen(index: number) {
  if (navData.openGroup === index) {
    setNavData('openGroup', -1)
  } else {
    setNavData('openGroup', index)
  }
}

function NavGroup(props: { index: number }) {
  return (
    <>
      <Show when={props.index === navData.openGroup}>
        <div class="nav-group">
          <div class="nav-group-title" onClick={() => setOpen(props.index)}>
            {navData.groups[props.index].groupName}
          </div>
          <For each={navData.groups[props.index].links}>
            {(link) => <GroupItem text={link.text} href={link.href} />}
          </For>
        </div>
      </Show>
      <Show when={props.index !== navData.openGroup}>
        <div class="nav-group">
          <div class="nav-group-title" onClick={() => setOpen(props.index)}>
            {navData.groups[props.index].groupName}
          </div>
        </div>
      </Show>
    </>
  )
}

// <nav class="display flex flex-row py-2 bg-red-100">
export function Nav() {
  // createEffect(() => {
  //   console.log('navData:', navStoreData())
  //   const len = Array.from(navData.groups).length
  //   console.log('navData groups length:', len)
  // })
  return (
    <Component filename="components/nav.tsx" initialState="open">
      <nav>
        <For each={navGroups}>{(group, idx) => <><NavGroup index={idx()} /><NavSpacer /></>}</For>
      </nav>
    </Component>
  )
}

//* this data worked
/*
// const [navData, setNavData] = createStore({
//   groups: [
//     {
//       index: 0,
//       groupName: 'main',
//       displayName: 'Main',
//       open: true,
//       links: [
//         { text: '/', href: '/' },
//         { text: '/about', href: '/about' },
//       ],
//     },
//     {
//       index: 1,
//       groupName: 'users',
//       displayName: '/users:',
//       open: true,
//       links: [
//         { text: 'Users', href: '/users' },
//         { text: 'Add User', href: '/users/add' },
//         { text: 'Users Submission Demo', href: '/users/use-submission-demo' },
//       ],
//     },
//   ],
// })
*/

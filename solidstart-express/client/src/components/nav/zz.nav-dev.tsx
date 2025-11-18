import { A } from '@solidjs/router'
import { createSignal, For, Show, createEffect, createReaction } from 'solid-js'
import { useLocation } from '@solidjs/router'
import { ButtonLink } from '~/components/buttons/button-link'
import { set } from 'zod'

function Link(props: { href: string; text: string }) {
  const clsItm = `text-xs p-1`
  const clsItemActive = `text-white bg-blue-600`
  // const clsItemInactive = `text-blue-600 hover:text-blue-800 bg-blue-100`
  const clsItemInactive = `hover:text-blue-800 hover:bg-blue-100`
  return (
    <A
      href={props.href}
      class={`${clsItm} text-orange-500 sm:text-red-500 md:text-green-500 lg:text-blue-500 xl:text-purple-500`}
      inactiveClass={`${clsItemInactive}`}
      activeClass={`${clsItemActive}`}
      end
    >
      {props.text}
    </A>
  )
}

const [pathName, setPathname] = createSignal('/')

const groups = [
  {
    groupName: 'group1',
    groupDisplayName: 'Group 1',
    links: [
      {
        index: 0,
        text: 'home',
        href: '/',
      },
      {
        index: 1,
        text: 'about',
        href: '/about',
      },
      {
        index: 2,
        text: 'users',
        href: '/users',
      },
    ],
  },
]

function ActiveLinks(props: { idx: number }) {
  return (
    <Link
      href={groups[0].links[props.idx].href}
      text={groups[0].links[props.idx].text}
    />
  )
}

function InactiveLinks(props: { idx: number }) {
  return (
    <div>
      <For each={groups[0].links.filter((l) => l.index !== props.idx)}>
        {(link) => <Link href={link.href} text={link.text} />}
      </For>
    </div>
  )
}

export default function NavGroup() {
  const [active, setActive] = createSignal(0)
  const [showAll, setShowAll] = createSignal(true)

  // createEffect(() => {
  //   console.log('active', active())
  // })

  return (
    <div id="tmp" class="bg-orange-200 sm:bg-red-200 md:bg-green-200 lg:bg-blue-200 xl:bg-purple-200 p-4">
      <ActiveLinks idx={active()} />
      <Show when={showAll()}>
        <InactiveLinks idx={active()} />
      </Show>
    </div>
  )
}

function Title(props: { title?: string }) {
  return <div class="text-sm font-semibold text-gray-700">{props.title}</div>
}

/*
return (
    <div class="w-fit border border-gray-300 rounded shadow bg-white overflow-hidden bg-gray-500">
      <div class="px-2 py-1.5 border-b border-gray-200">
        <Title title={pathName()} />
      </div>

      <div class="p-2">
        <For each={group.links.filter((l) => l.active)}>
        <A href='/'>Home</A>
        <A href='/users'>Users</A>
        <A href='/about'>About</A>
        <div id='all-links-tmp'>
        <For each={store().groups[0].links}>
          {(link) => {
            return (
              <Link
                href={link.href}
                text={`${link.text}(${link.active ? 'active' : 'inactive'})`}
              />
            )
          }}
        </For>
        </div>
        <div class="mb-2 font-semibold text-gray-700 border-b border-gray-300 pb-1">
          <For each={group.links.filter((l) => l.active)}>
            {(link) => {
              return (
                <Link
                  href={link.href}
                  text={`${link.text}(${link.active ? 'active' : 'inactive'})`}
                />
              )
            }}
          </For>
        </div>
        <div class="mb-2 font-semibold text-gray-700 border-b border-gray-300 pb-1">
          <For each={group.links.filter((l) => !l.active)}>
            {(link) => {
              return (
                <Link
                  href={link.href}
                  text={`${link.text}(${link.active ? 'active' : 'inactive'})`}
                />
              )
            }}
          </For>
        </div>
      </div>
    </div>
  )
*/

/*
<ul>
        <li>
          <A href="/" onClick={() => setActive(0)}>
            Home
          </A>
        </li>
        <li>
          <A href="/users" onClick={() => setActive(1)}>
            Users
          </A>
        </li>
        <li>
          <A href="/about" onClick={() => setActive(2)}>
            About
          </A>
        </li>
      </ul>
      */

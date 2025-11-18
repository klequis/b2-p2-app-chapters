import { Title } from '@solidjs/meta'
import { ParentProps, Show, createSignal } from 'solid-js'
import { ComponentTitlebar } from '~/components/component/component-titlebar'
import { PageTitle } from '~/components/page-title'

/**
 * @filename The filename to display in the title bar
 * @collapsible Whether the component is collapsible (default: true)
 * @defaultCollapsed The default collapsed state ('open' or 'closed', default: 'open')
 * @isRouteRoot Set to `true` when the component is the top-level route component. When true
 * the component will be rendered inside a centered max-width container. Defaults to false.
 */
export function Component(
  props: {
    filename: string
    title: string
    collapsible?: boolean
    initialState?: 'open' | 'closed' // Defaults to 'open'
    isRouteRoot?: boolean,
    // pageTitle?: string
  } & ParentProps
) {
  const [isCollapsed, setIsCollapsed] = createSignal(
    props.initialState === 'closed'
  )

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed())
  }

  return (
    <div class="component">
      {/*//* when closed */}
      <Show when={isCollapsed()}>
        <ComponentTitlebar
          filename={props.filename}
          isCollapsed={isCollapsed()}
          toggleCollapse={toggleCollapse}
        />
      </Show>
      {/*//* when open */}
      <Show when={!isCollapsed()}>
        <Show when={props.isRouteRoot}>
          <ComponentTitlebar
            filename={props.filename}
            isCollapsed={isCollapsed()}
            toggleCollapse={toggleCollapse}
          />
          <Title>{props.title}</Title>
        </Show>
   
        {props.children}
      </Show>
    </div>
  )
}

/*
   if it is a root it should have a title bar
   if not a root no title bar
   DivOuter should have shadow
*/

// function DivOuter(props: { isRouteRoot: boolean; children: any }) {
//   return (
//     // <div class="component-outer">
//     <div class="component">
//       {props.isRouteRoot ? props.children : props.children}
//     </div>
//   )
// }

// function DivInner(props: { children: any }) {
//   return <div class="component">{props.children}</div>
// }

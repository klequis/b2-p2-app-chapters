import { ParentProps, Show, createSignal } from 'solid-js'
import { ComponentTitlebar } from '~/components/component/component-titlebar'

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
    collapsible?: boolean
    initialState?: 'open' | 'closed' // Defaults to 'open'
    isRouteRoot?: boolean
  } & ParentProps
) {
  const [isCollapsed, setIsCollapsed] = createSignal(
    props.initialState === 'closed'
  )

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed())
  }

  return (
    <DivOuter isRouteRoot={props.isRouteRoot ?? false}>
      {/* if is collapsed */}
      <Show when={isCollapsed()}>
        <ComponentTitlebar
          filename={props.filename}
          isCollapsed={isCollapsed()}
          toggleCollapse={toggleCollapse}
        />
      </Show>
      {/* if not collapsed */}
      <Show when={!isCollapsed()}>
        <ComponentTitlebar
          filename={props.filename}
          isCollapsed={isCollapsed()}
          toggleCollapse={toggleCollapse}
        />
        <DivInner>{props.children}</DivInner>
      </Show>
    </DivOuter>
  )
}

function DivOuter(props: { isRouteRoot: boolean; children: any }) {
  return (
    // <div class="component-outer">
    <div class="component-outer">
      {props.isRouteRoot ? (
        <div class="component-inner">{props.children}</div>
      ) : (
        props.children
      )}
    </div>
  )
}

function DivInner(props: { children: any }) {
  return <div class="px-2 py-2">{props.children}</div>
}

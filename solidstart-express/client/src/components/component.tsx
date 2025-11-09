import { ParentProps, Show, createSignal } from 'solid-js'
import { OpenChevron } from '~/icons/open-chevron'
import { Filename } from '~/components/filename'

type DefaultCollapsed = 'open' | 'closed'

// props.defaultCollapsed ?? false
export function Component(
  props: {
    filename: string
    collapsible?: boolean
    defaultCollapsed?: 'open' | 'closed'
  } & ParentProps
) {
  const [isCollapsed, setIsCollapsed] = createSignal(
    (props.defaultCollapsed ?? 'open') === 'closed'
  )

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed())
  }

  return (
    <div
      onClick={() => props.collapsible && toggleCollapse()}
      //   class="w-full text-white py-1 px-1 bg-blue-500 flex items-center justify-between"
    >
      {/* if is collapsed */}
      <Show when={isCollapsed()}>
        <Titlebar filename={props.filename} collapsible={!!props.collapsible} isCollapsed={isCollapsed()} />
      </Show>
      {/* if not collapsed */}
      <Show when={!isCollapsed()}>
        <div>
          <Titlebar filename={props.filename} collapsible={!!props.collapsible} isCollapsed={isCollapsed()} />
        </div>
        <div>{props.children}</div>
      </Show>
    </div>
  )
}

function Titlebar(props: {
  filename: string
  collapsible: boolean
  isCollapsed: boolean
}) {
  return (
    <div class="w-full text-white py-1 px-1 bg-blue-500 flex items-center justify-between">
      <Filename text={props.filename} />
      <Show when={props.collapsible}>
        <OpenChevron direction={props.isCollapsed ? 'left' : 'down'} />
      </Show>
    </div>
  )
}

import { ParentProps, Show, createSignal, createEffect } from 'solid-js'
import { OpenChevron } from '~/icons/open-chevron'
import { Filename } from '~/components/filename'
import { getTime } from '~/utils/get-time'

type DefaultCollapsed = 'open' | 'closed'

// props.defaultCollapsed ?? false
export function Component(
  props: {
    filename: string
    collapsible?: boolean
    defaultCollapsed?: 'open' | 'closed'  // Defaults to 'open' for all components except nav
    level?: 'page' | 'component'
  } & ParentProps
) {
  const [isCollapsed, setIsCollapsed] = createSignal(
    props.defaultCollapsed === 'closed'  // Will be false (open) if defaultCollapsed is undefined
  )

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed())
  }

  return (
    <div class={props.level === 'page' ? 'max-w-5xl mx-auto px-4' : ''}>
      {/* if is collapsed */}
      <Show when={isCollapsed()}>
        <Titlebar 
          filename={props.filename} 
          collapsible={!!props.collapsible} 
          isCollapsed={isCollapsed()} 
          onCollapse={toggleCollapse}
        />
      </Show>
      {/* if not collapsed */}
      <Show when={!isCollapsed()}>
        <div>
          <Titlebar 
            filename={props.filename} 
            collapsible={!!props.collapsible} 
            isCollapsed={isCollapsed()} 
            onCollapse={toggleCollapse}
          />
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
  onCollapse: () => void
}) {
  const [currentTime, setCurrentTime] = createSignal(getTime())

  // Update time whenever any prop changes
  createEffect(() => {
    // Access all props to create dependencies
    props.filename
    props.collapsible
    props.isCollapsed
    setCurrentTime(getTime())
  })

  return (
    <div 
      class="w-full text-white py-1 px-1 bg-blue-500 flex items-center justify-between cursor-pointer"
      onClick={(e) => {
        e.stopPropagation() // Prevent event bubbling
        if (props.collapsible) {
          console.log('Titlebar clicked, trying to collapse')
          props.onCollapse()
        }
      }}
    >
      <div class="flex items-center gap-2">
        <Filename text={props.filename} />
        <span class="text-sm opacity-75">{currentTime()}</span>
      </div>
      <Show when={props.collapsible}>
        <OpenChevron direction={props.isCollapsed ? 'left' : 'down'} />
      </Show>
    </div>
  )
}

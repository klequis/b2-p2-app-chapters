import { ParentProps, Show, createSignal } from 'solid-js'
import { OpenChevron } from '~/icons/open-chevron-right'
import { Filename } from './filename'

interface ComponentProps extends ParentProps {
  filename: string
  collapsible?: boolean
  defaultCollapsed?: boolean
}

const [isCollapsed, setIsCollapsed] = createSignal(false)

// props.defaultCollapsed ?? false

function Titlebar(props: ComponentProps) {
  return (
    <div class="w-full text-white py-1 px-1 bg-blue-500 flex items-center justify-between">
      <Filename text={props.filename} />
      <OpenChevron isCollapsed={isCollapsed()} />
    </div>
  )
}

function Wrapper(props: ComponentProps & ParentProps) {
  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed())
  }
  return (
    <div
      onClick={toggleCollapse}
      //   class="w-full text-white py-1 px-1 bg-blue-500 flex items-center justify-between"
    >
      <Show when={!isCollapsed()}>
        {/* <Filename text={props.filename} /> */}
        <Titlebar filename={props.filename} />
        
      </Show>
      <Show when={isCollapsed()}>
        <div>
          {/* <Filename text={props.filename} /> */}
          <Titlebar filename={props.filename} />
        </div>
        <div>{props.children}</div>
      </Show>
    </div>
  )
}

export function NewTry(props: ComponentProps) {
  return <Wrapper filename={props.filename}>{props.children}</Wrapper>
}

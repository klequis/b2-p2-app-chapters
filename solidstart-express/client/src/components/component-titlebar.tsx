import { createEffect, createSignal, Show } from 'solid-js'
import { OpenChevron } from '~/icons/open-chevron'
import { Filename } from '~/components/filename'
import { getTime } from '~/utils/get-time'

export function ComponentTitlebar(props: {
  filename: string
  isCollapsed: boolean
  toggleCollapse: () => void
}) {
  const [currentTime, setCurrentTime] = createSignal(getTime())

  // Update time whenever any prop changes
  createEffect(() => {
    setCurrentTime(getTime())
  })

  return (
    <div
      class="component-titlebar"
      onClick={(e) => {
        e.stopPropagation() // Prevent event bubbling
        props.toggleCollapse()
      }}
    >
      <div class="flex items-center gap-2">
        <Filename text={props.filename} />
        <span class="text-sm opacity-75">{currentTime()}</span>
      </div>
      <OpenChevron direction={props.isCollapsed ? 'left' : 'down'} />
    </div>
  )
}
